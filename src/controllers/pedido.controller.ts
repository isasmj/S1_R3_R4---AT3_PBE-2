import { Request, Response } from "express";
import { PedidoService } from "../services/pedido.service";

export class PedidoController {
    constructor(private _service = new PedidoService()) { }

    selecionarTodos = async (req: Request, res: Response) => {
        try {
            const pedidos = await this._service.selecionarTodos();
            res.status(200).json({ pedidos });
        } catch (error: unknown) {
            console.error(error);
            if (error instanceof Error) {
                return res.status(500).json({ message: 'Erro no servidor', errorMessage: error.message });
            }
            res.status(500).json({ message: 'Erro desconhecido' });
        }
    }

    selecionaById = async (req: Request, res: Response) => {
        try {
            const id = Number(req.query.id);
            const pedidoCompleto = await this._service.selecionaById(id);
            if (!pedidoCompleto) return res.status(404).json({ message: "Pedido não encontrado" });
            res.status(200).json({ pedido: pedidoCompleto });
        } catch (error: unknown) {
            if (error instanceof Error) {
                return res.status(500).json({ errorMessage: error.message });
            }
        }
    }

    criar = async (req: Request, res: Response) => {
        try {
            const { idCliente, idVendedor, itens } = req.body;
            if (!itens || !Array.isArray(itens) || itens.length === 0) {
                return res.status(400).json({ message: "O pedido deve conter pelo menos um item." });
            }
            const novoPedidoId = await this._service.criar(Number(idCliente), Number(idVendedor), itens);
            res.status(201).json({ message: "Pedido realizado com sucesso", idPedido: novoPedidoId });
        } catch (error: unknown) {
            console.error(error);
            if (error instanceof Error) {
                return res.status(500).json({ message: 'Erro ao processar pedido', errorMessage: error.message });
            }
            res.status(500).json({ message: 'Erro desconhecido' });
        }
    }
    editar = async (req: Request, res: Response) => {
        try {
            const { idCliente, idVendedor, itens } = req.body;
            const id = Number(req.query.id);
            const alterado = await this._service.editar(id, Number(idCliente), Number(idVendedor), itens);
            return res.status(200).json({ alterado });
        } catch (error: unknown) {
            if (error instanceof Error) {
                return res.status(500).json({ message: 'Erro ao editar pedido', errorMessage: error.message });
            }
        }
    }

    deletar = async (req: Request, res: Response) => {
        try {
            const id = Number(req.query.id);
            const deletado = await this._service.deletar(id);
            if (deletado.affectedRows === 0) {
                return res.status(404).json({ message: "Pedido não encontrado" });
            }
            res.status(200).json({ deletado });
        } catch (error: unknown) {
            if (error instanceof Error) {
                return res.status(500).json({ errorMessage: error.message });
            }
        }
    }


}

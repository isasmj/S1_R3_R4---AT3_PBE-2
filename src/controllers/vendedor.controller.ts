import { Request, Response } from "express";
import { VendedorService } from "../services/vendedor.service";

export class VendedorController {
    constructor(private _service = new VendedorService()) { }

    selecionarTodos = async (req: Request, res: Response) => {
        try {
            const vendedores = await this._service.selecionarTodos();
            res.status(200).json({ vendedores });
        } catch (error: unknown) {
            console.error(error);
            if (error instanceof Error) {
                return res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message });
            }
            res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: 'Erro desconhecido' });
        }
    }

    selecionaById = async (req: Request, res: Response) => {
        try {
            const id = Number(req.query.id);
            const vendedor = await this._service.selecionaById(id);
            if (!vendedor) return res.status(404).json({ message: "Vendedor não encontrado" });
            res.status(200).json({ vendedor });
        } catch (error: unknown) {
            if (error instanceof Error) {
                return res.status(500).json({ errorMessage: error.message });
            }
        }
    }


    criar = async (req: Request, res: Response) => {
        try {
            const { nome, email, cpf, cargo, cargaHoraria } = req.body;
            const novo = await this._service.criar(nome, email, cpf, cargo, cargaHoraria);
            res.status(201).json({ novo });
        } catch (error: unknown) {
            console.error(error);
            if (error instanceof Error) {
                return res.status(500).json({ message: 'Erro ao criar vendedor', errorMessage: error.message });
            }
            res.status(500).json({ message: 'Erro desconhecido' });
        }
    }

    editar = async (req: Request, res: Response) => {
        try {
            const { nome, email, cpf, cargo, cargaHoraria } = req.body;
            const id = Number(req.query.id);

            const alterado = await this._service.editar(id, nome, email, cpf, cargo, cargaHoraria);
            res.status(200).json({ alterado });
        } catch (error: unknown) {
            console.error(error);
            if (error instanceof Error) {
                return res.status(500).json({ message: 'Erro ao editar vendedor', errorMessage: error.message });
            }
            res.status(500).json({ message: 'Erro desconhecido' });
        }
    }


    deletar = async (req: Request, res: Response) => {
        try {
            const id = Number(req.query.id);
            const deletado = await this._service.deletar(id);
            if (deletado.affectedRows === 0) {
                return res.status(404).json({ message: "Vendedor não encontrado" });
            }
            res.status(200).json({ deletado });
        } catch (error: unknown) {
            console.error(error);
            if (error instanceof Error) {
                return res.status(500).json({ message: 'Erro ao deletar vendedor', errorMessage: error.message });
            }
            res.status(500).json({ message: 'Erro desconhecido' });
        }
    }
}

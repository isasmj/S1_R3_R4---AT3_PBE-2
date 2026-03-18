import { Request, Response } from "express";
import { ClienteService } from "../services/cliente.service";

export class ClienteController {
    constructor(private _service = new ClienteService()) { }

    selecionarTodos = async (req: Request, res: Response) => {
        try {
            const clientes = await this._service.selecionarTodos();
            res.status(200).json({ clientes });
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
            if (!id || id <= 0) {
                throw new Error("O id deve ser um número valido");
            }
            const cliente = await this._service.selecionaById(id);
            if (!cliente) return res.status(404).json({ message: "cliente não encontrado" });
            res.status(200).json({ cliente });
        } catch (error: unknown) {
            if (error instanceof Error) {
                return res.status(500).json({ errorMessage: error.message });
            }
        }
    }

    criar = async (req: Request, res: Response) => {
        try {
            const { nome, email, cpf, telefone } = req.body;
            const novo = await this._service.criar(nome, email, cpf, telefone);
            res.status(201).json({ novo });
        } catch (error: unknown) {
            console.error(error);
            if (error instanceof Error) {
                return res.status(500).json({ message: 'Erro ao criar cliente', errorMessage: error.message });
            }
            res.status(500).json({ message: 'Erro desconhecido' });
        }
    }

    editar = async (req: Request, res: Response) => {
        try {
            const { nome, email, cpf, telefone } = req.body;
            const id = Number(req.query.id);
            const alterado = await this._service.editar(id, nome, email, cpf, telefone);
            res.status(200).json({ alterado });
        } catch (error: unknown) {
            console.error(error);
            if (error instanceof Error) {
                return res.status(500).json({ message: 'Erro ao editar cliente', errorMessage: error.message });
            }
            res.status(500).json({ message: 'Erro desconhecido' });
        }
    }

    deletar = async (req: Request, res: Response) => {
        try {
            const id = Number(req.query.id);
            const deletado = await this._service.deletar(id);
            if (deletado.affectedRows === 0) {
                return res.status(404).json({ message: "Cliente não encontrado" });
            }
            res.status(200).json({ deletado });
        } catch (error: unknown) {
            console.error(error);
            if (error instanceof Error) {
                return res.status(500).json({ message: 'Erro ao deletar cliente', errorMessage: error.message });
            }
            res.status(500).json({ message: 'Erro desconhecido' });
        }
    }
}

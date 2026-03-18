import { Request, Response } from "express";
import { CategoriaService } from "../services/categoria.service";

export class CategoriaController {
    constructor(private _service = new CategoriaService()) { }

    selecionarTodos = async (req: Request, res: Response) => {
        try {
            const categorias = await this._service.selecionarTodos();
            res.status(200).json({ categorias });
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
            if (!id || id <= 0) throw new Error("id invalido");
            const categoriasPorId = await this._service.selecionaById(id);
            res.status(200).json({ categoriasPorId });
        } catch (error: unknown) {
            if (error instanceof Error) return res.status(500).json({ errorMessage: error.message });
        }
    }

    criar = async (req: Request, res: Response) => {
        try {
            const { descricao } = req.body;
            const novo = await this._service.criar(descricao);
            res.status(201).json({ novo });
            console.log(descricao)
        } catch (error: unknown) {
            console.error(error);
            if (error instanceof Error) {
                return res.status(500).json({ message: 'Erro ao criar categoria', errorMessage: error.message });
            }
            res.status(500).json({ message: 'Erro desconhecido' });
        }


    }

    editar = async (req: Request, res: Response) => {
        try {
            const { descricao } = req.body;
            const id = Number(req.query.id);
            const alterado = await this._service.editar(id, descricao);
            res.status(200).json({ alterado });
        } catch (error: unknown) {
            console.error(error);
            if (error instanceof Error) {
                return res.status(500).json({ message: 'Erro ao editar categoria', errorMessage: error.message });
            }
            res.status(500).json({ message: 'Erro desconhecido' });
        }
    }

    deletar = async (req: Request, res: Response) => {
        try {
            const id = Number(req.query.id);
            const deletado = await this._service.deletar(id);
            if (deletado.affectedRows === 0) {
                return res.status(404).json({ message: "Categoria não encontrada" });
            }
            res.status(200).json({ deletado });
        } catch (error: unknown) {
            if (typeof error === 'object' && error !== null && 'code' in error) {
                const err = error as { code?: string };
                if (err.code === 'ER_ROW_IS_REFERENCED_2') {
                    return res.status(400).json({ message: 'Não é possível excluir a categoria verifique se existem produtos vinculados' });
                }
            }
            if (error instanceof Error) {
                return res.status(500).json({ message: 'Erro ao deletar', errorMessage: error.message });
            }
            res.status(500).json({ message: 'Erro desconhecido' });
        }
    }



}

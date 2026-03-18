import { Request, Response } from "express";
import { ProdutoService } from "../services/produto.service";

export class ProdutoController {
    constructor(private _service = new ProdutoService()) { }

    selecionarTodos = async (req: Request, res: Response) => {
        try {
            const produtos = await this._service.selecionarTodos();
            res.status(200).json({ produtos });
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
            const produto = await this._service.selecionaById(id);
            if (!produto) return res.status(404).json({ message: "Produto não encontrado" });
            res.status(200).json({ produto });
        } catch (error: unknown) {
            if (error instanceof Error) return res.status(500).json({ errorMessage: error.message });
        }
    }

    criar = async (req: Request, res: Response) => {
        try {
            const { nomeProd, valor, idCategoria } = req.body;
            if (!req.file) {
                return res.status(400).json({ message: "A imagem do produto é obrigatoria" });
            }
            const imagem = req.file.filename;
            const novo = await this._service.criar(nomeProd, Number(valor), Number(idCategoria), imagem);
            res.status(201).json({ novo });
        } catch (error: unknown) {
            console.error(error);
            if (error instanceof Error) {
                return res.status(500).json({ message: 'Erro ao criar produto', errorMessage: error.message });
            }
            res.status(500).json({ message: 'Erro desconhecido' });
        }
    }

    editar = async (req: Request, res: Response) => {
        try {
            const { nomeProd, valor, idCategoria } = req.body;
            const id = Number(req.query.id);
            const imagem = req.file ? req.file.filename : req.body.imagem;
            const alterado = await this._service.editar(id, nomeProd, Number(valor), Number(idCategoria), imagem);
            res.status(200).json({ alterado });
        } catch (error: unknown) {
            console.error(error);
            if (error instanceof Error) {
                return res.status(500).json({ message: 'Erro ao editar produto', errorMessage: error.message });
            }
            res.status(500).json({ message: 'Erro desconhecido' });
        }
    }

    deletar = async (req: Request, res: Response) => {
        try {
            const id = Number(req.query.id);
            const deletado = await this._service.deletar(id);
            if (deletado.affectedRows === 0) {
                return res.status(404).json({ message: "produto não encontrado" });
            }
            res.status(200).json({ deletado });
        } catch (error: unknown) {
            console.error(error);
            if (error instanceof Error) {
                return res.status(500).json({ message: 'Erro ao deletar produto', errorMessage: error.message });
            }
            res.status(500).json({ message: 'Erro desconhecido' });
        }
    }

}

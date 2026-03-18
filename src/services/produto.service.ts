import { ProdutoRepository } from "../repository/produto.repository";
import { Produto } from "../models/produto.model";

export class ProdutoService {
    constructor(private _repository = new ProdutoRepository()) { }

    async selecionarTodos() {
        return await this._repository.findAll();
    }

    async criar(nomeProd: string, valor: number, idCategoria: number, imagem: string) {
        const produto = Produto.criar(nomeProd, valor, idCategoria, imagem);
        return await this._repository.create(produto);
    }

    async editar(id: number, nomeProd: string, valor: number, idCategoria: number, imagem: string) {
        const produto = Produto.editar(id, nomeProd, valor, idCategoria, imagem);
        return await this._repository.update(id, produto);
    }

    async deletar(id: number) {
        const idValidado = Produto.deletar(id);
        const result = await this._repository.delete(idValidado);
        return result;
    }

    async selecionaById(id: number) {
        const result = await this._repository.findById(id);
        return result;
    }
};

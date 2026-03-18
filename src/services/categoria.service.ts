import { CategoriaRepository } from "../repository/categoria.repository";
import { Categoria } from "../models/categoria.model";

export class CategoriaService {
    constructor(private _repository = new CategoriaRepository()) { }

    async selecionarTodos() {
        return await this._repository.findAll();
    }

    async selecionaById(id: number) {
        const result = await this._repository.findById(id);
        return result;
    }


    async criar(descricao: string) {
        const categoria = Categoria.criar(descricao);
        return await this._repository.create(categoria);
    }

    async editar(id: number, descricao: string) {
        const categoria = Categoria.editar(id, descricao);
        return await this._repository.update(id, categoria);
    }

    async deletar(id: number) {
        const idValidado = Categoria.deletar(id);
        const result = await this._repository.delete(idValidado);
        return result;
    }


}

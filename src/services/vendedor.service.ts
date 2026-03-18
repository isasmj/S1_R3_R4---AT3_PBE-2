import { VendedorRepository } from "../repository/vendedor.repository";
import { Vendedor } from "../models/vendedor.model";

export class VendedorService {
    constructor(private _repository = new VendedorRepository()) { }

    async selecionarTodos() {
        return await this._repository.findAll();
    }

    async selecionaById(id: number) {
        const result = await this._repository.findById(id);
        return result;
    }

    async criar(nome: string, email: string, cpf: string, cargo: string, cargaHoraria: number) {
        const vendedor = Vendedor.criar(nome, email, cpf, cargo, cargaHoraria);
        return await this._repository.create(vendedor);
    }

    async editar(id: number, nome: string, email: string, cpf: string, cargo: string, cargaHoraria: number) {
        const vendedor = Vendedor.editar(id, nome, email, cpf, cargo, cargaHoraria);
        return await this._repository.update(id, vendedor);
    }

    async deletar(id: number) {
        const idValidado = Vendedor.deletar(id);
        const result = await this._repository.delete(idValidado);
        return result;
    }


};

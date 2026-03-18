import { ClienteRepository } from "../repository/cliente.repository";
import { Cliente } from "../models/cliente.model";

export class ClienteService {
    constructor(private _repository = new ClienteRepository()) { }

    async selecionarTodos() {
        return await this._repository.findAll();
    }

    async criar(nome: string, email: string, cpf: string, telefone: number) {
        const cliente = Cliente.criar(nome, email, cpf, telefone);
        return await this._repository.create(cliente);
    }

    async editar(id: number, nome: string, email: string, cpf: string, telefone: number) {
        const cliente = Cliente.editar(id, nome, email, cpf, telefone);
        return await this._repository.update(id, cliente);
    }

    async deletar(id: number) {
        const idValidado = Cliente.deletar(id);
        const result = await this._repository.delete(idValidado);
        return result;
    }

    async selecionaById(id: number) {
        const result = await this._repository.findById(id);
        return result;
    }
};

import { Usuario, IUsuario } from "./usuario.model";

export interface ICliente extends IUsuario {
    telefone: number;
}

export class Cliente extends Usuario {
    private _telefone: number;
    constructor(nome: string, email: string, cpf: string, telefone: number, id?: number) {
        super(nome, email, cpf, id);
        this._telefone = telefone;
    }

    public get id(): number | undefined { return this._id }
    public get nome(): string { return this._nome }
    public get email(): string { return this._email }
    public get cpf(): string { return this._cpf }
    public get telefone(): number { return this._telefone }

    public static criar(nome: string, email: string, cpf: string, telefone: number): Cliente {
        return new Cliente(nome, email, cpf, telefone);
    }

    public static editar(id: number, nome: string, email: string, cpf: string, telefone: number): Cliente {
        return new Cliente(nome, email, cpf, telefone, id);
    }

    public static deletar(id: number): number {
        if (!id || id <= 0) throw new Error("O id deve ser um número valido");
        return id;
    }
}

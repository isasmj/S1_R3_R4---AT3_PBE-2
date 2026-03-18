import { Usuario, IUsuario } from "./usuario.model";

export interface IVendedor extends IUsuario {
    cargo: string;
    cargaHoraria: number;
}

export class Vendedor extends Usuario {
    private _cargo: string;
    private _cargaHoraria: number
    constructor(nome: string, email: string, cpf: string, cargo: string, cargaHoraria: number, id?: number) {
        super(nome, email, cpf, id);
        this._cargo = cargo;
        this._cargaHoraria = cargaHoraria
    }
    public get id(): number | undefined { return this._id }
    public get nome(): string { return this._nome }
    public get email(): string { return this._email }
    public get cpf(): string { return this._cpf }
    public get cargo(): string { return this._cargo }
    public get cargaHoraria(): number { return this._cargaHoraria }

    public static criar(nome: string, email: string, cpf: string, cargo: string, cargaHoraria: number): Vendedor {
        return new Vendedor(nome, email, cpf, cargo, cargaHoraria);
    }
    public static editar(id: number, nome: string, email: string, cpf: string, cargo: string, cargaHoraria: number): Vendedor {
        return new Vendedor(nome, email, cpf, cargo, cargaHoraria, id);
    }
    public static deletar(id: number): number {
        if (!id || id <= 0) throw new Error("O id deve ser um número valido")
        return id;
    }
}

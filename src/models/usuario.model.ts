import { RowDataPacket } from "mysql2";

export interface IUsuario extends RowDataPacket {
    id?: number;
    nome: string;
    email: string;
    cpf: string;
}

export abstract class Usuario {
    protected _id?: number;
    protected _nome: string;
    protected _email: string;
    protected _cpf: string;
    constructor(nome: string, email: string, cpf: string, id?: number) {
        this._nome = nome;
        this._email = email;
        this._cpf = cpf;
        this._id = id;
    }


    public get id(): number | undefined { return this._id }
    public get nome(): string { return this._nome }
    public get email(): string { return this._email }
}
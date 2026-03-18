import { RowDataPacket } from "mysql2";

export interface IProduto extends RowDataPacket {
    id?: number;
    nomeProd: string;
    valor: number;
    idCategoria: number;
    imagem: string;
    dataCad?: Date;
}

export class Produto {
    private _id?: number;
    private _nomeProd: string = "";
    private _valor: number;
    private _idCategoria: number;
    private _imagem: string;
    private _dataCad?: Date;
    constructor(nomeProd: string, valor: number, idCategoria: number, imagem: string, id?: number, dataCad?: Date) {
        this.nomeProd = nomeProd;
        this._valor = valor;
        this._idCategoria = idCategoria;
        this._imagem = imagem;
        this._id = id;
        this._dataCad = dataCad || new Date()
    }

    public get id(): number | undefined { return this._id }
    public get nomeProd(): string { return this._nomeProd }
    public get valor(): number { return this._valor }
    public get idCategoria(): number { return this._idCategoria }
    public get imagem(): string { return this._imagem }
    public get dataCad(): Date | undefined { return this._dataCad }

    public set nomeProd(value: string) {
        if (!value || value.trim().length < 3) {
            throw new Error("O nome do produto deve ter pelo menos 3 caracteres");
        }
        this._nomeProd = value;
    }
    public static criar(nomeProd: string, valor: number, idCategoria: number, imagem: string): Produto {
        return new Produto(nomeProd, valor, idCategoria, imagem);
    }
    public static editar(id: number, nomeProd: string, valor: number, idCategoria: number, imagem: string): Produto {
        if (!id || id <= 0) throw new Error("id invalido para edição");
        return new Produto(nomeProd, valor, idCategoria, imagem, id)
    }
    public static deletar(id: number): number {
        if (!id || id <= 0) {
            throw new Error("O id deve ser um número valido para exclusão");
        }
        return id;
    }
}

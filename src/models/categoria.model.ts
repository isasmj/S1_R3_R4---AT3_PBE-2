import { RowDataPacket } from "mysql2";

export interface ICategoria extends RowDataPacket {
    id?: number;
    descricao: string;
    dataCad?: Date;
}
export class Categoria {
    private _id?: number;
    private _descricao: string = "";;
    private _dataCad?: Date;
    constructor(descricao: string, dataCad?: Date, id?: number) {
        this._descricao = descricao;
        this._id = id;
        this._dataCad = dataCad || new Date();

        if (!descricao || descricao.trim().length < 3) {
            throw new Error("O nome da categoria deve ter pelo menos 3 caracteres");
        }
    }

    public get id(): number | undefined { return this._id }
    public get descricao(): string { return this._descricao }
    public get dataCad(): Date | undefined { return this._dataCad }


    public set descricao(value: string) {
        if (!value || value.trim().length < 3) {
            throw new Error("O nome da categoria deve ter pelo menos 3 caracteres");
        }
        this._descricao = value;
    }
    public static criar(descricao: string,): Categoria {
        return new Categoria(descricao);
    }
    public static editar(id: number, descricao: string): Categoria {
        if (!id || id <= 0) throw new Error("id invalido para edição");
        return new Categoria(descricao, undefined, id);
    }
    public static deletar(id: number): number {
        if (!id || id <= 0) {
            throw new Error("O id deve ser um número valido para exclusão");
        }
        return id;
    }
}

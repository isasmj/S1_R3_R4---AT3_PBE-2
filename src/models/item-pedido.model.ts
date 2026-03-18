import { RowDataPacket } from "mysql2";

export interface IItemPedido extends RowDataPacket {
    id?: number;
    idPedido?: number;
    idProduto: number;
    quantidade: number;
    valorUnitario: number;
}

export class ItemPedido {
    private _id?: number;
    private _idPedido?: number;
    private _idProduto: number;
    private _quantidade: number;
    private _valorUnitario: number;
    constructor(idProduto: number, quantidade: number, valorUnitario: number, idPedido?: number, id?: number) {
        this._idProduto = idProduto;
        this._quantidade = quantidade;
        this._valorUnitario = valorUnitario;
        this._idPedido = idPedido;
        this._id = id;

        if (quantidade <= 0) throw new Error("Quantidade deve ser maior que 0");
    }

    public get id(): number | undefined { return this._id }
    public get idPedido(): number | undefined { return this._idPedido }
    public get idProduto(): number { return this._idProduto }
    public get quantidade(): number { return this._quantidade }
    public get valorUnitario(): number { return this._valorUnitario }
    public get subtotal(): number { return this._quantidade * this._valorUnitario }

    public static criar(idProduto: number, quantidade: number, valorUnitario: number): ItemPedido {
        return new ItemPedido(idProduto, quantidade, valorUnitario);
    }
    public static editar(id: number, idProduto: number, quantidade: number, valorUnitario: number, idPedido: number): ItemPedido {
        if (!id || id <= 0) throw new Error("id invalido para edição do item");
        return new ItemPedido(idProduto, quantidade, valorUnitario, idPedido, id);
    }
    public static deletar(id: number): number {
        if (!id || id <= 0) {
            throw new Error("O id deve ser um númro valido");
        }
        return id;
    }
}

import { RowDataPacket } from "mysql2";

export interface IPedido extends RowDataPacket {
    id?: number;
    idCliente: number;
    idVendedor: number;
    dataPed?: Date
}

export class Pedido {
    private _id?: number;
    private _idCliente: number;
    private _idVendedor: number;
    private _dataPed?: Date;
    constructor(idCliente: number, idVendedor: number, id?: number, dataPed?: Date) {
        this._idCliente = idCliente;
        this._idVendedor = idVendedor;
        this._id = id;
        this._dataPed = dataPed || new Date()
    }

    public get id(): number | undefined { return this._id }
    public get idCliente(): number { return this._idCliente }
    public get idVendedor(): number { return this._idVendedor }
    public get dataPed(): Date | undefined { return this._dataPed }

    public static criar(idCliente: number, idVendedor: number): Pedido {
        return new Pedido(idCliente, idVendedor);
    }
    public static editar(id: number, idCliente: number, idVendedor: number): Pedido {
        return new Pedido(idCliente, idVendedor, id);
    }
    public static deletar(id: number): number {
        if (!id || id <= 0) throw new Error("O id deve ser um número valido");
        return id;
    }
}


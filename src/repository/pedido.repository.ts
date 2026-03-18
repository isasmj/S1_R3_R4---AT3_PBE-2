import { db } from "../database/connection.database";
import { IPedido, Pedido } from "../models/pedido.model";
import { ItemPedido } from "../models/item-pedido.model";
import { ResultSetHeader } from "mysql2/promise";

export class PedidoRepository {
    async findAll(): Promise<IPedido[]> {
        const [rows] = await db.execute<IPedido[]>('select * from pedidos;');
        return rows;
    }

    async findById(id: number): Promise<any> {
        const sqlPedido = 'select * from pedidos where idPedido = ?;';
        const [pedidoRows] = await db.execute<IPedido[]>(sqlPedido, [id]);
        const pedido = pedidoRows[0];
        if (!pedido) return undefined;

        const sqlItens = 'select idProduto, quantidade, valorUnidade, (quantidade * valorUnidade) as subtotal from ItensPedidos where idPedido = ?;';
        const [itensRows] = await db.execute(sqlItens, [id]);
        return { ...pedido, itens: itensRows };
    }

    async create(dados: Pedido, itens: ItemPedido[]): Promise<number> {
        const sqlPedido = 'insert into pedidos (idCliente, idVendedor) values (?, ?);';
        const [resPedido] = await db.execute<ResultSetHeader>(sqlPedido, [dados.idCliente, dados.idVendedor]);
        const pedidoId = resPedido.insertId;

        const sqlItem = 'insert into ItensPedidos (idPedido, idProduto, quantidade, valorUnidade) values (?, ?, ?, ?);';
        for (const item of itens) {
            await db.execute(sqlItem, [pedidoId, item.idProduto, item.quantidade, item.valorUnitario]);
        }
        return pedidoId;
    }

    async update(id: number, dados: Pedido, itens: ItemPedido[]): Promise<ResultSetHeader> {
        const sqlPedido = 'update pedidos set idCliente = ?, idVendedor = ? where idPedido = ?;';
        const [resPedido] = await db.execute<ResultSetHeader>(sqlPedido, [dados.idCliente, dados.idVendedor, id]);

        const sqlItem = 'update ItensPedidos set quantidade = ?, valorUnidade = ? where idPedido = ? and idProduto = ?;';
        for (const item of itens) {
            await db.execute(sqlItem, [item.quantidade, item.valorUnitario, id, item.idProduto]);
        }
        return resPedido;
    }


    async delete(id: number): Promise<ResultSetHeader> {
        await db.execute('delete from ItensPedidos where idPedido = ?;', [id]);
        const [rows] = await db.execute<ResultSetHeader>('delete from pedidos where idPedido = ?;', [id]);
        return rows;
    }

};

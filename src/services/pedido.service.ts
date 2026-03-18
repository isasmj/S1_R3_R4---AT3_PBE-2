import { PedidoRepository } from "../repository/pedido.repository";
import { Pedido } from "../models/pedido.model";
import { ItemPedido } from "../models/item-pedido.model";

export class PedidoService {
    constructor(private _repository = new PedidoRepository()) { }
    async selecionarTodos() {
        return await this._repository.findAll();
    }


    async selecionaById(id: number) {
        const result = await this._repository.findById(id);
        return result;
    }

    async criar(idCliente: number, idVendedor: number, itensRequest: any[]) {
        const pedido = Pedido.criar(idCliente, idVendedor);
        const itensObjetos = itensRequest.map(item => {
            return ItemPedido.criar(item.idProduto, item.quantidade, item.valorUnitario);
        });
        return await this._repository.create(pedido, itensObjetos);
    }

    async editar(id: number, idCliente: number, idVendedor: number, itens: any[]) {
        const pedido = Pedido.editar(id, idCliente, idVendedor);
        const itensFormatados = (itens || []).map(item => {
            return new ItemPedido(item.idProduto, item.quantidade, item.valorUnitario);
        });
        return await this._repository.update(id, pedido, itensFormatados);
    }


    async deletar(id: number) {
        const idValidado = Pedido.deletar(id);
        const result = await this._repository.delete(idValidado)
        return result;
    }


};

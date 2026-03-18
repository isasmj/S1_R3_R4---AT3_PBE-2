import { Router } from "express";
import { PedidoController } from "../controllers/pedido.controller";

const pedidoRouter = Router();
const controller = new PedidoController();

pedidoRouter.get('/pedidos', controller.selecionarTodos);
pedidoRouter.get('/pedidos/:id', controller.selecionaById);
pedidoRouter.post('/pedidos', controller.criar);
pedidoRouter.put('/pedidos', controller.editar);
pedidoRouter.delete('/pedidos', controller.deletar);

export { pedidoRouter };

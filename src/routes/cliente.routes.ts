import { Router } from "express";
import { ClienteController } from "../controllers/cliente.controller";

const clienteRouter = Router();
const controller = new ClienteController();

clienteRouter.get('/clientes', controller.selecionarTodos);
clienteRouter.get('/clientes/:id', controller.selecionaById);
clienteRouter.post('/clientes', controller.criar);
clienteRouter.put('/clientes', controller.editar);
clienteRouter.delete('/clientes', controller.deletar);
export { clienteRouter };

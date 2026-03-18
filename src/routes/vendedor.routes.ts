import { Router } from "express";
import { VendedorController } from "../controllers/vendedor.controller";

const vendedorRouter = Router();
const controller = new VendedorController();

vendedorRouter.get('/vendedores', controller.selecionarTodos);
vendedorRouter.get('/vendedores/:id', controller.selecionaById);
vendedorRouter.post('/vendedores', controller.criar)
vendedorRouter.put('/vendedores', controller.editar);
vendedorRouter.delete('/vendedores', controller.deletar);
export { vendedorRouter };

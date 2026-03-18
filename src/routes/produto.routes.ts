import { Router } from "express";
import { ProdutoController } from "../controllers/produto.controller";
import uploadImage from "../middlewares/uploadImage.middleware";

const produtoRouter = Router();
const controller = new ProdutoController();

produtoRouter.get('/produtos', controller.selecionarTodos);
produtoRouter.get('/produtos/:id', controller.selecionaById);
produtoRouter.post('/produtos', uploadImage, controller.criar);
produtoRouter.put('/produtos', uploadImage, controller.editar);
produtoRouter.delete('/produtos', controller.deletar);
export { produtoRouter };

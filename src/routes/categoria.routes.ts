import { Router } from "express";
import { CategoriaController } from "../controllers/categoria.controller";
import uploadImage from "../middlewares/uploadImage.middleware";

const categoriaRouter = Router();
const controller = new CategoriaController();


categoriaRouter.get('/categoria', controller.selecionarTodos);
categoriaRouter.get('/categoria/:id', controller.selecionaById);
categoriaRouter.post('/categoria', controller.criar);
categoriaRouter.put('/categoria', controller.editar);
categoriaRouter.delete('/categoria', controller.deletar);

export { categoriaRouter };

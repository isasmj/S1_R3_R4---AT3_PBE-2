import { Router } from "express";
import { categoriaRouter } from "./categoria.routes";
import { produtoRouter } from "./produto.routes";
import { clienteRouter } from "./cliente.routes";
import { vendedorRouter } from "./vendedor.routes";
import { pedidoRouter } from "./pedido.routes";

const router = Router();

router.use('/', categoriaRouter);
router.use('/', produtoRouter);
router.use('/', clienteRouter);
router.use('/', vendedorRouter);
router.use('/', pedidoRouter);

export default router;

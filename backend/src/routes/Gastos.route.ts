import { Router } from "express";
import { GastosController } from "../controllers/GastosController.js";

const route = Router();

route.get('/', GastosController.getAllGastos);
route.post('/create',GastosController.createGasto);
route.get('/:id',GastosController.findGasto);
route.patch('/:id',GastosController.updateGasto);
route.delete('/:id',GastosController.deleteGasto);

export default route;
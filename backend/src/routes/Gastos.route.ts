import { Router } from "express";
import { GastosController } from "../controllers/GastosController.js";

const route = Router();

route.get('/', GastosController.getAllGastos);


export default route;
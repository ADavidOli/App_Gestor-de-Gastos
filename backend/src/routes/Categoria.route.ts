import { Router } from "express";
import { CategoriasController } from "../controllers/CategoriasController.js";

const route = Router();

route.get('/', CategoriasController.getCategorias);
route.post('/create', CategoriasController.createCategorias);
route.get('/:id', CategoriasController.GetOneCategoria);
route.patch('/:id',CategoriasController.UpdateCategoria);
route.patch('/state/:id',CategoriasController.CategoriaState);

export default route;
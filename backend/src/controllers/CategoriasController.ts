import type { Request, Response } from "express";
import { CategoriasService } from "../services/Categorias.service.js";
import type { Body, Params, Req } from "../types/request.type.js";
import type { categoriaI, CategoriaId, CreateCategoriaDTO, UpdateCategoriaDTO } from "../types/categorias.type.js";
export class CategoriasController {

    static async getCategorias(req: Request, res: Response) {

        try {
            const categorias = await CategoriasService.getCategorias();
            return res.status(200).json({
                categorias
            })

        } catch (error) {
            return res.status(500).json({
                msg: error instanceof Error ? error.message : "Error interno"
            })
        }
    }

    static async createCategorias(req: Body<CreateCategoriaDTO>, res: Response) {
        try {
            const categoriaObj = req.body;
            const nuevaCategoria = await CategoriasService.createCategoria(categoriaObj);
            return res.status(202).json({
                msg: "categoria creada con exito",
                nuevaCategoria
            })
        } catch (error) {
            return res.status(500).json({
                msg: error instanceof Error ? error.message : "Error interno"
            })
        }
    }

    static async GetOneCategoria(req:Params<CategoriaId>, res:Response) {
        try {
            const id = Number(req.params.id);
            const categoria = await CategoriasService.getOneCategoria({id});
            return res.status(200).json({
                categoria
            })
        } catch (error) {
            return res.status(500).json({
                msg: error instanceof Error ? error.message : "Error interno"
            });
        }
    }
    static async UpdateCategoria(req:Req<CategoriaId, UpdateCategoriaDTO>, res:Response) {
        try {
            const id = Number(req.params.id);
            const updateObj = req.body;
            
            const categoria = await CategoriasService.updateCategoria({id}, updateObj)

            return res.status(200).json({
                msg: "categoria actualizada con exito",
                categoria
            })

            console.log(updateObj)
        } catch (error) {
            return res.status(404).json({
                msg: error instanceof Error ? error.message : "Error interno"
            })
        }
    } 
    static async CategoriaState(req:Params<CategoriaId>, res: Response) {
        try {
            const id = Number(req.params.id);
            const categoria = await CategoriasService.categoriaState({id});
            res.status(200).json({
                msg: "estado actualizado correctamente",
                categoria
            })
        } catch (error) {
            return res.status(404).json({
                msg: error instanceof Error ? error.message : "Error interno"
            })
        }
     
    }

}
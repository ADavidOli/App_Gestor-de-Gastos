import type { Req, Params, Body } from "../types/request.type.js";
import type {  Request, Response } from "express";
import { GastosService } from "../services/Gastos.service.js";
import type { createGastosDTO, GastosId, updateGastoDTO } from "../types/gastos.type.js";

export class GastosController {

    static async getAllGastos(req:Request,res: Response){
        try {
            const gastos = await GastosService.getGastos();
            return res.status(200).json({
                msg: "gastos obtenidos correctamente",
                gastos
            })
        } catch (error) {
            return res.status(500).json({
                msg: error instanceof Error ? error.message : "Error interno"
            })
        }
    }
    static async createGasto(req:Body<createGastosDTO>, res:Response){
        try {
            const datos = req.body;
            const gasto = await GastosService.postGastos(datos);
            return res.status(201).json({
                msg: "gasto creado con exito",
                gasto
            })
        } catch (error) {
            return res.status(500).json({
                msg: error instanceof Error ? error.message : "Error interno"
            })
        }
    }
    static async findGasto(req:Params<GastosId>, res:Response){
        try {
            const id = Number(req.params.id);
            const gasto = await GastosService.findGastoById({id})
            return  res.status(200).json({
                msg: "gasto obtenido con exito",
                gasto
            })
            
        } catch (error) {
            return res.status(500).json({
                msg: error instanceof Error ? error.message : "Error interno"
            })
        }
    }

    static async updateGasto(req:Req<GastosId, updateGastoDTO> , res: Response){
        try {
            const id = Number(req.params.id);
            const gasto = req.body;

            const gastoActualizado = await GastosService.updateGasto({id}, gasto);
            
            return res.status(201).json({
                msg: "gasto actualizado correctamente",
                gastoActualizado
            })
            

            
        } catch (error) {
            return res.status(500).json({
                msg: error instanceof Error ? error.message : "Error interno"
            })
        }
    }

    static async deleteGasto(req:Params<GastosId>, res:Response){
        try {
            const id = req.params.id;
            const mensaje =  await GastosService.deleteGasto({id});
            return res.status(200).json({
                msg: mensaje
            })
        } catch (error) {
            return res.status(500).json({
                msg: error instanceof Error ? error.message : "Error interno"
            })
        }
    }
}
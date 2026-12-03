import type { Req, Params, Body } from "../types/request.type.js";
import type {  Request, Response } from "express";
import { GastosService } from "../services/Gastos.service.js";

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
}
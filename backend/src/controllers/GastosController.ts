import type { Req, Params, Body, Query } from "../types/request.type.js";
import type { Request, Response } from "express";
import { GastosService } from "../services/Gastos.service.js";
import type { createGastosDTO, GastosId, updateGastoDTO } from "../types/gastos.type.js";
import type { filtrosI } from "../types/filtros.type.js";
import { AppMessage } from "../message/AppMessage.js";

export class GastosController {

    static async getAllGastos(req: Query<filtrosI>, res: Response) {
    try {

        const parametrosPermitidos = ['mes', 'anio'];

        const propiedades = Object.keys(req.query);

        if (propiedades.some(propiedad => !parametrosPermitidos.includes(propiedad))) {
            throw new AppMessage(400, 'Parámetro no permitido por el sistema');
        }

        const filtro: filtrosI = {};

        if (req.query.mes !== undefined) {
            filtro.mes = Number(req.query.mes);
        }

        if (req.query.anio !== undefined) {
            filtro.anio = Number(req.query.anio);
        }

        const gastos = await GastosService.getGastos(filtro);

        return res.status(200).json({
            msg: 'Gastos obtenidos correctamente',
            gastos
        });

    } catch (error) {
        return res.status(
            error instanceof AppMessage ? error.statusCode : 500
        ).json({
            msg: error instanceof Error ? error.message : 'Error interno'
        });
    }
}
    static async createGasto(req: Body<createGastosDTO>, res: Response) {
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
    static async findGasto(req: Params<GastosId>, res: Response) {
        try {
            const id = Number(req.params.id);
            const gasto = await GastosService.findGastoById({ id })
            return res.status(200).json({
                msg: "gasto obtenido con exito",
                gasto
            })

        } catch (error) {
            return res.status(500).json({
                msg: error instanceof Error ? error.message : "Error interno"
            })
        }
    }

    static async updateGasto(req: Req<GastosId, updateGastoDTO>, res: Response) {
        try {
            const id = Number(req.params.id);
            const gasto = req.body;

            const gastoActualizado = await GastosService.updateGasto({ id }, gasto);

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

    static async deleteGasto(req: Params<GastosId>, res: Response) {
        try {
            const id = req.params.id;
            const mensaje = await GastosService.deleteGasto({ id });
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
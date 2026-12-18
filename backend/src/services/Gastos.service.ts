import type { QueryResult } from "pg";
import { pool } from "../config/db.js";
import { AppMessage } from "../message/AppMessage.js";
import type { filtrosI } from "../types/filtros.type.js";
import type { createGastosDTO, GastosI, GastosId, updateGastoDTO } from "../types/gastos.type.js";

export class GastosService {
    private static validarFiltros(filtro: filtrosI): void {

        if (filtro.mes !== undefined) {
            if (!Number.isInteger(filtro.mes) || filtro.mes < 1 || filtro.mes > 12) {
                throw new AppMessage(400, "El mes ingresado no es válido");
            }
        }

        if (filtro.anio !== undefined) {
            if (!Number.isInteger(filtro.anio) || filtro.anio < 2000) {
                throw new AppMessage(400, "El año ingresado no es válido");
            }
        }

    }


    static async getGastos(filtros: filtrosI = {}): Promise<GastosI[]> {

        // 1. Comprobar propiedades permitidas
        const propiedades = Object.keys(filtros);

        const parametrosPermitidos = ['mes', 'anio'];

        if (propiedades.some(propiedad => !parametrosPermitidos.includes(propiedad))) {
            throw new AppMessage(400, "Filtro no permitido por el sistema");
        }

        // 2. Validar valores
        this.validarFiltros(filtros);

        // 3. Si no existen filtros, obtener todos los gastos
        if (propiedades.length === 0) {

            const resultado = await pool.query<GastosI>(
                `SELECT * FROM gastos ORDER BY codigo ASC`
            );

            return resultado.rows;
        }

        // 4. Construir consulta dinámica
        const condiciones: string[] = [];
        const valores: number[] = [];

        for (const propiedad of propiedades) {

            switch (propiedad) {

                case 'mes':

                    valores.push(filtros.mes!);

                    condiciones.push(
                        `EXTRACT(MONTH FROM fecha) = $${valores.length}`
                    );

                    break;

                case 'anio':

                    valores.push(filtros.anio!);

                    condiciones.push(
                        `EXTRACT(YEAR FROM fecha) = $${valores.length}`
                    );

                    break;
            }
        }

        // 5. Ejecutar consulta
        const query = `
        SELECT *
        FROM gastos
        WHERE ${condiciones.join(' AND ')}
        ORDER BY codigo ASC
    `;

        const resultado = await pool.query<GastosI>(query, valores);

        return resultado.rows;

    }

    static async postGastos(datos: createGastosDTO): Promise<GastosI> {
        const { descripcion, monto, fecha, usuario_id, categoria_id } = datos
        const crearGasto = await pool.query('INSERT INTO gastos (descripcion, monto, fecha, usuario_id, categoria_id) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [descripcion, monto, fecha, usuario_id, categoria_id]);
        return crearGasto.rows[0]
    }
    static async findGastoById(dato: GastosId): Promise<GastosI> {
        const resultado = await pool.query('SELECT * FROM gastos WHERE id = $1', [dato.id])
        if (resultado.rows.length === 0) {
            throw new AppMessage(404, "No existe un gasto registrado");
        }

        return resultado.rows[0];

    }
    static async updateGasto(GastoId: GastosId, datos: updateGastoDTO): Promise<GastosI> {
        const campos = Object.keys(datos)

        if (campos.length === 0) {
            throw new AppMessage(400, "No se realizo ningun cambio")
        }
        const columnasPermitidos = ['descripcion', 'categoria_id', 'monto', 'fecha'];
        if (campos.some(campo => !columnasPermitidos.includes(campo))) {
            throw new AppMessage(400, "campo de actualizacion no permitido")
        }
        await this.findGastoById(GastoId)

        const columnas: string[] = [];
        const valores: unknown[] = [];
        Object.entries(datos).forEach(([key, valor]) => {
            columnas.push(key);
            valores.push(valor);
        })



        //agregamos el id para la sentencia where
        valores.push(GastoId.id);

        const setClause = columnas.map((columna, index) => `${columna} = $${index + 1}`).join(', ');
        const idPlaceholder = `$${valores.length}`;

        const resultado = await pool.query<GastosI>(
            `UPDATE gastos SET ${setClause} WHERE id = ${idPlaceholder} RETURNING *`, valores
        );

        if (!resultado.rows[0]) {
            throw new AppMessage(404, "No se pudo actualizar el gasto");
        }

        return resultado.rows[0];

    }

    static async deleteGasto(gastoId: GastosId): Promise<string> {
        await this.findGastoById(gastoId)
        const resultado = await pool.query('DELETE FROM gastos WHERE id = $1 RETURNING codigo', [gastoId.id]);
        return `El gasto ${resultado.rows[0].codigo} ha sido eliminado correctamente`
    }

}
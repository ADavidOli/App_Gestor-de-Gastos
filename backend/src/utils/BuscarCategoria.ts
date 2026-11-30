import { pool } from "../config/db.js"
import { AppMessage } from "../message/AppMessage.js";


export const ValidarCategoriaByNombre = async (nombre: string, idExcluir?: number):Promise<void> => {

    const condicion = idExcluir !== undefined ? 'nombre = $1 AND id != $2' : 'nombre = $1';
    const valores = idExcluir !== undefined ? [nombre, idExcluir] : [nombre];
    const buscando = await pool.query(`SELECT * FROM categorias WHERE ${condicion}`, valores)

    if (buscando.rows.length > 0) {
        throw new AppMessage(409, "ya existe esa categoria");
    }

}
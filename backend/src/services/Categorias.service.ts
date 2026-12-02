import { pool } from "../config/db.js";
import { AppMessage } from "../message/AppMessage.js";
import type { categoriaI, CategoriaId, CreateCategoriaDTO, UpdateCategoriaDTO } from "../types/categorias.type.js";
import { ValidarCategoriaByNombre } from "../utils/BuscarCategoria.js";

export class CategoriasService {
    static async getCategorias(): Promise<categoriaI[]> {
        const resultado = await pool.query<categoriaI>('SELECT * FROM categorias ORDER BY codigo ASC');
        return resultado.rows;
    }
    static async createCategoria(categoria: CreateCategoriaDTO): Promise<categoriaI> {
        const { nombre, descripcion } = categoria;

        // const buscarCategoria = await pool.query('SELECT * FROM categorias WHERE nombre = $1', [nombre]);

        await ValidarCategoriaByNombre(nombre);

        const resultado = await pool.query('INSERT INTO categorias (nombre, descripcion) VALUES ($1, $2) RETURNING *', [nombre, descripcion]);

        return resultado.rows[0];
    }
    static async getOneCategoria(date: CategoriaId): Promise<categoriaI> {
        const resultado = await pool.query('SELECT * FROM categorias WHERE id = $1', [date.id]);
        if (resultado.rows.length === 0) {
            throw new AppMessage(404, "no existe una categoria en la base de datos");
        }
        return resultado.rows[0]
    }
    static async updateCategoria(idCategoria: CategoriaId, datos: UpdateCategoriaDTO) {

        //con esto sabemos los keys que van llegande de nuestro objeto.
        const campos = Object.keys(datos);
        //agregando validacion por si el usuario no envia datos a la actualizacion
        if (campos.length === 0) {
            throw new AppMessage(400, "no se realizo ninguna actualizacion");
        }
        // validamos las columnas permitidas
        const columnasPermitidas = ['nombre', 'descripcion'];

        if (campos.some(campo => !columnasPermitidas.includes(campo))) {
            throw new AppMessage(400, "Campo de actualización no permitido");
        }
        // comprobamos que exista la categoria
        await this.getOneCategoria(idCategoria);

        // agregamos un arreglo de columna y valores.
        const columnas: string[] = [];
        const valores: unknown[] = [];

        // recorremos los datos. formato para arreglos sobre arreglos, en este caso arreglo de dos elementos. [[],[]] y los agregamos a nuestros arreglos
        Object.entries(datos).forEach(([key, valor]) => {
            columnas.push(key);
            valores.push(valor);
        })
        valores.push(idCategoria.id);
        // console.log(valores); //-> [$1, $2, $3]

        // validamos si existe la categoria.
        if (datos.nombre !== undefined) {
            await ValidarCategoriaByNombre(datos.nombre, idCategoria.id);
        }

        // generamos los placeholders de la consulta.
        const setClause = columnas.map((columna, index) => `${columna} = $${index + 1}`).join(', ');
        const idPlaceholder = `$${valores.length}`;
        // armamos la consulta.
        const resultado = await pool.query<categoriaI>(
            `UPDATE categorias SET ${setClause} WHERE id = ${idPlaceholder} RETURNING *`, valores
        );

        return resultado.rows[0];

    }

    static async categoriaState(idCategoaria: CategoriaId) {
        const state = (await this.getOneCategoria(idCategoaria)).activo;
        const nuevoEstado = state ? false : true;

        const resultado = await pool.query<categoriaI>(`UPDATE categorias SET activo = $1 WHERE id = $2 RETURNING *`, [nuevoEstado,idCategoaria.id]);
        return resultado.rows[0]
    }


}
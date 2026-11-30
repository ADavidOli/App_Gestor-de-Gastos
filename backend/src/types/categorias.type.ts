export interface categoriaI{
    id: number,
    codigo: string,
    nombre: string, 
    descripcion: string | null,
    es_predeterminada: boolean,
    activo: boolean,
    created_at: Date,
    updated_at: Date
}


export type CreateCategoriaDTO = Pick<categoriaI, 'nombre'| 'descripcion'>;
export type UpdateCategoriaDTO = Partial<CreateCategoriaDTO>;
export type CategoriaId = Pick<categoriaI, 'id'>;

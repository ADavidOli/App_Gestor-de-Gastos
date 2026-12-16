export interface GastosI {
    id: number,
    codigo: string,
    descripcion: string,
    monto: number,
    fecha: Date,
    usuario_id: number,
    categoria_id: number,
    created_at: Date,
    updated_at: Date
}


export type createGastosDTO = Pick<GastosI, 'descripcion' | 'monto' | 'fecha' | 'usuario_id' | 'categoria_id'>
export type GastosId = Pick<GastosI, 'id'>

type updateGasto = Pick<GastosI, 'descripcion' | 'categoria_id'>
export type  updateGastoDTO = Partial<updateGasto>
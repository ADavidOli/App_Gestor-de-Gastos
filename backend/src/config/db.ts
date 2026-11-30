import { Pool } from "pg";
import { env } from "./env.js";


export const pool = new Pool({

    host: env.DB_HOST,
    port: env.DB_PORT,
    user: env.DB_USER,
    password: env.DB_PASSWORD,
    database: env.DB_NAME
});

pool.on('error', (err)=>{
    console.error('ERROR inesperado en el pol de PostgreSQL', err)
});

export const ConnectDB = async (): Promise<void> => {
    const client = await pool.connect();

    try {
        console.log('Conexión exitosa con PostgreSQL');
    } finally {
        client.release();
    }
};


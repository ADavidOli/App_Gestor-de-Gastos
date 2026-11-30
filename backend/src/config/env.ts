import dotenv from "dotenv";

dotenv.config();

export const env = {
    PORT: Number(process.env.APP_PORT ?? 3000),
    DB_USER: process.env.DB_USER ?? '',
    DB_HOST: process.env.DB_HOST ?? '',
    DB_NAME: process.env.DB_NAME ?? '',
    DB_PASSWORD: process.env.DB_PASSWORD ?? '',
    DB_PORT: Number(process.env.DB_PORT ?? 5432),
}

const requiredEnv = [
    'DB_NAME',
    'DB_USER',
    'DB_PASSWORD',
    'DB_HOST',
    'DB_PORT',
] as const;

for (const key of requiredEnv) {
    if (!env[key]) {
        throw new Error(`La variable ${key} no está definida`);
    }
}

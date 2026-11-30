import app from "./app.js";
import { ConnectDB } from "./config/db.js";
import { env } from "./config/env.js";

async function startServer() : Promise<void> {
    try {
        await ConnectDB();
        app.listen(env.PORT,()=>{
            console.log(`servidor funcionando en el puerto ${env.PORT}`)
        })
    } catch (error) {
        console.log(error, "Error al inicar el servidor");
    }
}

startServer();
import express from "express";
import cors from "cors";
import CategoriasRouter from './routes/Categoria.route.js'
import GastosRouter from './routes/Gastos.route.js';


const app = express();
app.use(cors());
app.use(express.json());


app.get("/api/health", (_req, res)=>{

    res.json({
        status: "ok",
        message: "Gestor de gastos funcionando"
    });
})

// declaracion de rutas

app.use('/api/categorias', CategoriasRouter);
app.use('/api/gastos',GastosRouter);

export default app;
import express from "express";
import cors from "cors";
import CategoriasRouter from './routes/Categoria.route.js'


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

export default app;
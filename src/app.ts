import express from "express";

const app = express();

app.get("/", (req, res) => {
    res.json({ 
        message: "Restaurant Ordering System API" 
    });
});

app.get("/categories", (req, res) => {
    res.status(200).json({
        message: "Lista de categorias"
    });
});

app.get("/products", (req, res) => {
    res.status(200).json({
        message: "Lista de produtos"
    });
});

export default app;
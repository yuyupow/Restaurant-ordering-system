import express from "express";
import {randomUUID} from "node:crypto";

const app = express();

const entradasCategory = randomUUID();
const principalProduct = randomUUID();
const bebidasCategory = randomUUID();

app.use(express.json());

app.get("/", (req, res) => {
    res.json({ 
        message: "Restaurant Ordering System API" 
    });
});

const categories = [
  {
    "id": randomUUID(),
    "name": "Entradas",
    "description": "Pratos leves e aperitivos servidos antes da refeição principal."
  },
  {
    "id": randomUUID(),
    "name": "Pratos Principais",
    "description": "Refeições completas preparadas para o almoço ou jantar."
  },
  {
    "id": randomUUID(),
    "name": "Bebidas",
    "description": "Bebidas alcoólicas e não alcoólicas para acompanhar as refeições."
  }
]

const products = [
  {
    "id": randomUUID(),
    "name": "Salada Caesar",
    "description": "Alface, frango grelhado, croutons e molho Caesar.",
    "price": 12.99,
    "categoryId": entradasCategory
    },
    {
    "id": randomUUID(),
    "name": "Sopa de Legumes",
    "description": "Sopa quente feita com uma variedade de legumes frescos.",
    "price": 8.99, 
    "categoryId": entradasCategory
    },
    {
    "id": randomUUID(),
    "name": "Filé de Salmão Grelhado",
    "description": "Filé de salmão grelhado servido com legumes e arroz.",
    "price": 18.99,
    "categoryId": principalProduct
    },
    {
    "id": randomUUID(),
    "name": "Espaguete à Bolonhesa",
    "description": "Espaguete servido com molho à bolonhesa e queijo parmesão.",
    "price": 14.99,
    "categoryId": principalProduct
    },
    {
    "id": randomUUID(),
    "name": "Suco de Laranja Natural",
    "description": "Suco de laranja 100% natural, sem adição de açúcar.",
    "price": 5.99,
    "categoryId": bebidasCategory
    }
]

app.get("/categories", (req, res) => {
    res.status(200).json(categories);
});

app.get("/categories/:id", (req, res) => {
    const category = categories.find((category) => {
        return category.id === req.params.id;
    });
    if (!category) {
        return res.status(404).json({
             message: "Category not found",
        });
    }
    res.status(200).json(category);
});

app.post("/categories", (req, res) => {
    const category = req.body;
    categories.push(category);
    res.status(201).json(category);
});

app.get("/products", (req, res) => {
    res.status(200).json(products);
});

app.get("/products/:id", (req, res) => {
    const product = products.find((product) => {
        return product.id === req.params.id;
    });
    if (!product) {
        return res.status(404).json({
             message: "Product not found",
        });
    }
    res.status(200).json(product);
});

app.post("/products", (req, res) => {
    const product = req.body;
    products.push(product);
    res.status(201).json(product);
});

export default app;
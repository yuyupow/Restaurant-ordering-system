//import http from "node:http";
import app from "./app.js";
const port = 3000;
/*const routes = {
    "/":{
        message: "Restaurant Ordering System API",
    },
    "/categories": {
        message: "Lista de categorias",
    },
    "/products": {
        message: "Lista de produtos",
    },
};

const server = http.createServer((req, res) => {
    const response = routes[req.url as keyof typeof routes];
    if(!response){
        res.writeHead(404, 
            { "Content-Type": "application/json"   
        });
            return res.end(
                JSON.stringify({
                    message: "Rota não encontrada"
            })
        )
    }
    res.writeHead(200, { "Content-Type": "application/json" 

    });
     res.end(JSON.stringify(response));
});
*/
app.listen(port, () => {
    console.log(`Servidor executando em http://localhost:${port}`);
});
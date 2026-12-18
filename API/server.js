import express from "express";
import PublicRouter from "./routes/public.js";
import PrivateRouter from "./routes/private.js";

/* Metodos HTTP

Get - Pegar
Post - Criar
Put - Editar varios
Patch - Editar um
Delete - Deletar

*/

const app = express(); // chama o express 
app.use(express.json()); // permite o uso do json com express

const PORT = 3000; // valor da porta local

app.listen(PORT, ()=> console.log(`O servidor está rodando na porta ${PORT} `)); // se estiver ok, roda assim que inicializado

app.use('/', PublicRouter) // rota publica
app.use('/', PrivateRouter) // rota privada
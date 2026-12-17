import express from "express";

/* Metodos HTTP

Get - Pegar
Post - Criar
Put - Editar varios
Patch - Editar um
Delete - Deletar

*/

const app = express(); // chama o express

const PORT = 3000; // valor da porta local

app.listen(PORT, ()=> console.log(`O servidor está rodando na porta ${PORT} `)); // se estiver ok, roda assim que inicializado

app.get('/cadastro', (req, res)=> {
    res.send('tudo ok')
});
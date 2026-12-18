import express from "express";
import { PrismaClient } from "@prisma/client";

const router = express.Router();
const prisma = new PrismaClient();

router.get('/listar', async (req, res) => {

    try{
        // pega todos os usuarios do db mas sem mostrar a senha
        const users = await prisma.user.findMany( {omit: {password: true} } )

        res.status(200).json({message: "Usuarios listados", users})

    } catch(erro){
        res.status(500).send('Erro no sistema')
        console.log(erro)
    }
});

export default router;
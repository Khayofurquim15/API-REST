import express from "express";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient()

const router = express.Router(); // rotas

// ROTA DE CADASTRO

router.post('/cadastro', async (req, res)=> {

    const user = req.body; // pega as informções

    const salt = await bcrypt.genSalt(10)
    const hashPassword = await bcrypt.hash(user.password, salt) // criptografa a senha 

    try{// caso algo de errado aqui

        const userDb = await prisma.user.create({
            data:{
                email: user.email,
                name: user.name,
                password: hashPassword,
            },
        })
        res.status(201).json(userDb);

    } catch(erro){// nada roda e cai o cath de erro
        console.log('Erro no sistema, tente novamente...', erro)
        res.send('Erro no sistema! Tente novamente...')
    }
});

export default router;
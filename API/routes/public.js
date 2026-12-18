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


// ROTA DE LOGIN

router.post('/login', async (req, res)=> {
    
    try{
        const userInfo = req.body; 

        // procura pelo usuario no banco de dados
        const user = await prisma.user.findUnique({ 
            where: { email: userInfo.email },
        })

        // Verifica se o usuario existe
        if(!user){
            return res.status(404).json( {message: 'Usuario não encontrado, crie uma conta'} )
        }

        // compara a senha do banco com a digitada
        const isMatch = await bcrypt.compare(userInfo.password, user.password)

        if(!isMatch){
            return res.status(400).send('Senha incorreta, Tente novamente.')
        }

        // gerer o token JWT

        res.send('Senha correta, Usuario encontrado!')

    } catch(erro){
        console.log('Erro no servidor', erro)
        res.send('Erro no servidor! Tente novamente...')
    } 

});

export default router;
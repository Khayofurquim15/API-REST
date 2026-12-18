import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

// antes de ir pra rota passa por aq
const auth = (req, res, next)=> {

    const token = req.headers.authorization;

    console.log(token)

    if(!token){
        return res.status(401).json({ message: 'Acesso negado! crie uma conta.'})
    }

    try{
        const decoded = jwt.verify(token.replace('Bearer ', ''), JWT_SECRET ) // verfica o token

        req.userId = decoded.id

        next() // significa que pode ir pra rota

    }catch(erro){
        res.status(501).send('Erro na autorização')
        console.log(erro)
    }
}

export default auth;
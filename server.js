const express = require("express");
const server = express();
const port = 3004;
const db = require("./config/db")
const Roupas = require("./models/roupas.models");
const { json } = require("sequelize");
server.use(express.json())

server.post("/", async (req, res) => {
    await Roupas.create({
        nome: req.body.nome,
        descricao: req.body.descricao
    }).then((roupas)=>{
        res.status(200).json(roupas);
        console.log("cadastrado com sucesso")
    }).catch((erro)=>{
        res.status(500).json(erro);
        console.log('erro ao cadastrar', error);
    })
})

async function conectarDB( ){ 
    try {
        db.authenticate()
        console.log("autenticado com sucesso")
    } catch (error){ 
        console.erro("erro ao conectar", error)
    }
}; conectarDB()

server.listen(3004, () => {
    console.log("funcionando")
});
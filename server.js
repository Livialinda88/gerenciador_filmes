import Fastify from 'fastify'
import { Pool } from 'pg'

const sql = new Pool({
 user: "postgres",
 password: "senai",
 host: "localhost",
 port: 5432,
 database: "cinema_db"
})

const servidor = Fastify()

// TESTE DA API
servidor.get('/', () => {
 return "API funcionando!"
})


// ---------------- USUARIOS ----------------

// listar usuarios
servidor.get('/usuarios', async () => {
 const resultado = await sql.query('SELECT * FROM usuario')
 return resultado.rows
})

// criar usuario
servidor.post('/usuarios', async (request, reply) => {

 const { nome, senha } = request.body

 if(!nome || !senha){
  return reply.status(400).send({erro:"nome ou senha invalidos"})
 }

 await sql.query(
 'INSERT INTO usuario (nome,senha) VALUES ($1,$2)',
 [nome,senha]
 )

 return {mensagem:"usuario criado"}
})

// editar usuario
servidor.put('/usuarios/:id', async (request, reply) => {

 const {id} = request.params
 const {nome,senha} = request.body

 await sql.query(
 'UPDATE usuario SET nome=$1, senha=$2 WHERE id=$3',
 [nome,senha,id]
 )

 return {mensagem:"usuario atualizado"}
})

// deletar usuario
servidor.delete('/usuarios/:id', async (request) => {

 const {id} = request.params

 await sql.query(
 'DELETE FROM usuario WHERE id=$1',
 [id]
 )

 return {mensagem:"usuario deletado"}
})


// ---------------- FILMES ----------------

// listar filmes
servidor.get('/filmes', async () => {

 const resultado = await sql.query('SELECT * FROM filmes')

 return resultado.rows
})

// criar filme
servidor.post('/filmes', async (request) => {

 const {titulo,genero,ano_lancamento,diretor} = request.body

 await sql.query(
 'INSERT INTO filmes (titulo,genero,ano_lancamento,diretor) VALUES ($1,$2,$3,$4)',
 [titulo,genero,ano_lancamento,diretor]
 )

 return {mensagem:"filme cadastrado"}
})

// editar filme
servidor.put('/filmes/:id', async (request) => {

 const {id} = request.params
 const {titulo,genero,ano_lancamento,diretor} = request.body

 await sql.query(
 'UPDATE filmes SET titulo=$1,genero=$2,ano_lancamento=$3,diretor=$4 WHERE id=$5',
 [titulo,genero,ano_lancamento,diretor,id]
 )

 return {mensagem:"filme atualizado"}
})

// deletar filme
servidor.delete('/filmes/:id', async (request) => {

 const {id} = request.params

 await sql.query(
 'DELETE FROM filmes WHERE id=$1',
 [id]
 )

 return {mensagem:"filme deletado"}
})


// iniciar servidor
servidor.listen({port:3000}).then(()=>{
 console.log("Servidor rodando em http://localhost:3000")
})
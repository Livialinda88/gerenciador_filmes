import Fastify from 'fastify'
import { Pool } from 'pg'

const servidor = Fastify()

const sql = new Pool({
  user: "postgres",
  password: "senai",
  host: "localhost",
  port: 5432,
  database: "cinema_db"
})

servidor.get('/', () => {
  return 'Olá! A API está funcionando corretamente.'
})

servidor.get('/usuarios', async () => {
  const resultado = await sql.query('SELECT * FROM usuario')
  return resultado.rows
})

servidor.post('/usuarios', async (request, reply) => {
  const { nome, senha } = request.body
  await sql.query('INSERT INTO usuario (nome, senha) VALUES ($1, $2)', [nome, senha])
  return reply.status(201).send({ mensagem: "Usuário cadastrado com sucesso!" })
})

servidor.get('/filmes', async () => {
  const resultado = await sql.query('SELECT * FROM filmes')
  return resultado.rows
})

servidor.post('/filmes', async (request, reply) => {
  const { titulo, genero, ano_lancamento, diretor } = request.body
  await sql.query(
    'INSERT INTO filmes (titulo, genero, ano_lancamento, diretor) VALUES ($1, $2, $3, $4)',
    [titulo, genero, ano_lancamento, diretor]
  )
  return reply.status(201).send({ mensagem: "Filme cadastrado!" })
})

servidor.put('/filmes/:id', async (request) => {
  const { id } = request.params
  const { titulo, genero, ano_lancamento, diretor } = request.body
  await sql.query(
    'UPDATE filmes SET titulo = $1, genero = $2, ano_lancamento = $3, diretor = $4 WHERE id = $5',
    [titulo, genero, ano_lancamento, diretor, id]
  )
  return { mensagem: 'Filme atualizado!' }
})

servidor.delete('/filmes/:id', async (request, reply) => {
  const { id } = request.params
  await sql.query('DELETE FROM filmes WHERE id = $1', [id])
  return reply.status(204).send()
})

servidor.listen({ port: 3000 }).then(() => {
  console.log("Servidor rodando em http://localhost:3000")
})
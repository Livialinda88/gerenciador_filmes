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

servidor.post('/usuarios/cadastro', async (request, reply) => {
  const { nome, email, senha } = request.body
  await sql.query('INSERT INTO usuarios (nome, email, senha) VALUES ($1, $2, $3)', [nome, email, senha])
  return reply.status(201).send({ mensagem: "Usuario criado" })
})

servidor.post('/usuarios/login', async (request, reply) => {
  const { email, senha } = request.body
  const res = await sql.query('SELECT * FROM usuarios WHERE email = $1 AND senha = $2', [email, senha])
  if (res.rows.length === 0) return reply.status(401).send({ erro: "Login invalido" })
  return { mensagem: "Logado", usuario: res.rows[0] }
})

servidor.post('/chamados', async (request, reply) => {
  const { titulo, descricao, responsavel_id } = request.body
  await sql.query('INSERT INTO chamados (titulo, descricao, responsavel_id) VALUES ($1, $2, $3)', [titulo, descricao, responsavel_id])
  return reply.status(201).send({ mensagem: "Chamado aberto" })
})

servidor.get('/chamados', async (request) => {
  const { responsavel_id } = request.query
  if (responsavel_id) {
    const res = await sql.query('SELECT * FROM chamados WHERE responsavel_id = $1', [responsavel_id])
    return res.rows
  }
  const res = await sql.query('SELECT * FROM chamados')
  return res.rows
})

servidor.get('/chamados/:id', async (request) => {
  const { id } = request.params
  const res = await sql.query('SELECT * FROM chamados WHERE id = $1', [id])
  return res.rows[0]
})

servidor.put('/chamados/:id', async (request) => {
  const { id } = request.params
  const { titulo, descricao } = request.body
  await sql.query('UPDATE chamados SET titulo = $1, descricao = $2 WHERE id = $3', [titulo, descricao, id])
  return { mensagem: "Editado" }
})

servidor.delete('/chamados/:id', async (request, reply) => {
  const { id } = request.params
  await sql.query('DELETE FROM chamados WHERE id = $1', [id])
  return reply.status(204).send()
})

servidor.listen({ port: 3000 }).then(() => {
  console.log("Servidor rodando!")
})
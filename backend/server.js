const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  host: process.env.DB_HOST || 'db',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'ecodb',
  port: 5432
});

// Criar tabela automaticamente
pool.query(`
  CREATE TABLE IF NOT EXISTS mensagens (
    id SERIAL PRIMARY KEY,
    texto TEXT
  );
`);

app.get('/mensagens', async (req, res) => {
  const result = await pool.query('SELECT * FROM mensagens');
  res.json(result.rows);
});

app.post('/mensagens', async (req, res) => {
  const { texto } = req.body;
  await pool.query('INSERT INTO mensagens(texto) VALUES($1)', [texto]);
  res.send("Mensagem salva!");
});

app.listen(3000, () => {
  console.log("Backend rodando na porta 3000");
});
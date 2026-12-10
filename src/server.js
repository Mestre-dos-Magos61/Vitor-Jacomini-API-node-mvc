const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('./config/db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// POST /usuarios - Inserir novo usuário
app.post('/usuarios', async (req, res) => {
  try {
    const { nome, email } = req.body;
    if (!nome || !email) {
      return res.status(400).json({ erro: 'Nome e email são obrigatórios' });
    }
    const [result] = await db.query(
      'INSERT INTO usuarios (nome, email) VALUES (?, ?)',
      [nome, email]
    );
    return res.status(201).json({ id: result.insertId, nome, email });
  } catch (error) {
    return res.status(500).json({ erro: 'Erro ao cadastrar usuário', detalhes: error.message });
  }
});

// GET /usuarios - Listar todos os usuários
app.get('/usuarios', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM usuarios');
    return res.status(200).json(rows);
  } catch (error) {
    return res.status(500).json({ erro: 'Erro ao listar usuários', detalhes: error.message });
  }
});

// PUT /usuarios/:id - Atualizar usuário por ID
app.put('/usuarios/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { nome, email } = req.body;
    const [result] = await db.query(
      'UPDATE usuarios SET nome = ?, email = ? WHERE id = ?',
      [nome, email, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ erro: 'Usuário não encontrado' });
    }

    return res.status(200).json({ mensagem: 'Usuário atualizado com sucesso' });
  } catch (error) {
    return res.status(500).json({ erro: 'Erro ao atualizar usuário', detalhes: error.message });
  }
});

// DELETE /usuarios/:id - Remover usuário por ID
app.delete('/usuarios/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db.query(
      'DELETE FROM usuarios WHERE id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ erro: 'Usuário não encontrado' });
    }

    return res.status(200).json({ mensagem: 'Usuário removido com sucesso' });
  } catch (error) {
    return res.status(500).json({ erro: 'Erro ao deletar usuário', detalhes: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

const db = require('../config/db');

const UsuarioModel = {
  async listarTodos() {
    const [rows] = await db.query('SELECT * FROM usuarios');
    return rows;
  },

  async criar(nome, email) {
    const [result] = await db.query(
      'INSERT INTO usuarios (nome, email) VALUES (?, ?)',
      [nome, email]
    );
    return { id: result.insertId, nome, email };
  },

  async atualizar(id, nome, email) {
    const [result] = await db.query(
      'UPDATE usuarios SET nome = ?, email = ? WHERE id = ?',
      [nome, email, id]
    );
    return result.affectedRows;
  },

  async deletar(id) {
    const [result] = await db.query(
      'DELETE FROM usuarios WHERE id = ?',
      [id]
    );
    return result.affectedRows;
  }
};

module.exports = UsuarioModel;

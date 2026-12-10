const UsuarioModel = require('../models/usuarioModel');

const UsuarioController = {
  async listar(req, res) {
    try {
      const usuarios = await UsuarioModel.listarTodos();
      return res.status(200).json(usuarios);
    } catch (error) {
      return res.status(500).json({ erro: 'Erro ao listar usuários', detalhes: error.message });
    }
  },

  async criar(req, res) {
    try {
      const { nome, email } = req.body;
      if (!nome || !email) {
        return res.status(400).json({ erro: 'Nome e email são obrigatórios' });
      }
      const novoUsuario = await UsuarioModel.criar(nome, email);
      return res.status(201).json(novoUsuario);
    } catch (error) {
      return res.status(500).json({ erro: 'Erro ao cadastrar usuário', detalhes: error.message });
    }
  },

  async atualizar(req, res) {
    try {
      const { id } = req.params;
      const { nome, email } = req.body;
      const linhasAfetadas = await UsuarioModel.atualizar(id, nome, email);

      if (linhasAfetadas === 0) {
        return res.status(404).json({ erro: 'Usuário não encontrado' });
      }

      return res.status(200).json({ mensagem: 'Usuário atualizado com sucesso' });
    } catch (error) {
      return res.status(500).json({ erro: 'Erro ao atualizar usuário', detalhes: error.message });
    }
  },

  async deletar(req, res) {
    try {
      const { id } = req.params;
      const linhasAfetadas = await UsuarioModel.deletar(id);

      if (linhasAfetadas === 0) {
        return res.status(404).json({ erro: 'Usuário não encontrado' });
      }

      return res.status(200).json({ mensagem: 'Usuário removido com sucesso' });
    } catch (error) {
      return res.status(500).json({ erro: 'Erro ao deletar usuário', detalhes: error.message });
    }
  }
};

module.exports = UsuarioController;

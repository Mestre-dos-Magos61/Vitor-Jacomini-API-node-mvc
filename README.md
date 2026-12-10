# API Node.js com MySQL (Arquitetura MVC)

**Aluno:** Vitor Jacomini  
**Turma:** 3° DSN  
**Disciplina:** Programação Web III (PW3)

## Sobre o Projeto
Refatoração da API REST de usuários para o padrão arquitetural **MVC**, separando acesso ao banco (`models`), regras de negócio (`controllers`), definição de endpoints (`routes`) e configuração de conexão (`config`).

## Estrutura de Pastas
- `src/config/db.js` — Pool de conexão com MySQL
- `src/models/usuarioModel.js` — Queries SQL parametrizadas
- `src/controllers/usuarioController.js` — Tratamento de requisições e status HTTP
- `src/routes/usuarioRoutes.js` — Rotas da API (`/usuarios`)
- `src/server.js` — Inicialização do servidor Express

## Como Executar
1. Instale os pacotes com `npm install`
2. Rode `schema.sql` no MySQL/MariaDB
3. Configure o `.env` a partir de `.env.example`
4. Inicie com `npm start`

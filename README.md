# API REST com Node.js, Express e MySQL

**Aluno:** Vitor Jacomini  
**Turma:** 3° DSN  
**Disciplina:** Programação Web III (PW3)

## Sobre o Projeto
API RESTful monolítica desenvolvida em Node.js com Express e banco de dados relacional MySQL (`mysql2`), implementando as operações completas de CRUD (`POST`, `GET`, `PUT`, `DELETE`) para gerenciamento de usuários com proteção contra SQL Injection via queries parametrizadas.

## Tecnologias Utilizadas
* Node.js
* Express
* MySQL (`mysql2`)
* Dotenv
* CORS

## Como Executar o Projeto

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/Mestre-dos-Magos61/Vitor-Jacomini-API-node-com-sql.git
   cd Vitor-Jacomini-API-node-com-sql
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Configure o banco de dados:**
   Execute o script `schema.sql` no seu servidor MySQL para criar o banco `api_usuarios`, a tabela `usuarios` e os registros iniciais.

4. **Configure as variáveis de ambiente:**
   Copie o arquivo `.env.example` para `.env` e preencha com as credenciais do seu MySQL:
   ```bash
   cp .env.example .env
   ```

5. **Inicie o servidor:**
   ```bash
   npm start
   ```
   A API ficará disponível em `http://localhost:3000`.

## Endpoints Disponíveis
* `POST /usuarios` — Cadastra um novo usuário (`{ "nome": "...", "email": "..." }`)
* `GET /usuarios` — Lista todos os usuários cadastrados
* `PUT /usuarios/:id` — Atualiza os dados de um usuário existente
* `DELETE /usuarios/:id` — Remove um usuário pelo ID

# Projeto IFF Aula QC

Aplicação fullstack simples de cadastro e listagem de usuários.

## Estrutura

- `public/` - frontend (HTML/CSS/JS)
- `server.js` - backend Node.js/Express
- `data/users.json` - persistência dos usuários

## Instalação

1. `npm install`
2. `npm start`
3. Abra `public/index.html` ou use servidor estático de sua preferência

## API

- `GET /api/users` - lista usuários
- `POST /api/users` - cria usuário (JSON: {name, email, age})

## Observações

- Backend orientado a objeto com classes `User` e `UserStore`.
- Dados persistem em `data/users.json`.
- Frontend já consome `http://localhost:3000/api/users`.

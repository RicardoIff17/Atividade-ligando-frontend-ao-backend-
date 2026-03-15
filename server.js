const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const morgan = require('morgan');

const DATA_FILE = path.join(__dirname, 'data', 'users.json');

class User {
  constructor({ id, name, email, age }) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.age = age;
  }
}

class UserStore {
  constructor(filePath) {
    this.filePath = filePath;
    this.users = [];
    this.load();
  }

  load() {
    try {
      if (!fs.existsSync(this.filePath)) {
        this.save();
      }
      const content = fs.readFileSync(this.filePath, { encoding: 'utf-8' });
      this.users = Array.isArray(JSON.parse(content)) ? JSON.parse(content) : [];
    } catch (err) {
      console.error('Erro ao carregar dados de usuários:', err);
      this.users = [];
    }
  }

  save() {
    fs.writeFileSync(this.filePath, JSON.stringify(this.users, null, 2), { encoding: 'utf-8' });
  }

  getAll() {
    return this.users;
  }

  add(userData) {
    const newUser = new User({
      id: this._nextId(),
      ...userData
    });

    this.users.push(newUser);
    this.save();
    return newUser;
  }

  _nextId() {
    if (this.users.length === 0) return 1;
    return Math.max(...this.users.map(u => u.id)) + 1;
  }
}

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const store = new UserStore(DATA_FILE);

app.get('/', (req, res) => {
  res.json({ message: 'API de Usuários funcionando' });
});

app.get('/api/users', (req, res) => {
  const users = store.getAll();
  res.status(200).json({ count: users.length, data: users });
});

app.post('/api/users', (req, res) => {
  const { name, email, age } = req.body;

  if (!name || !email || typeof age !== 'number' || age <= 0) {
    return res.status(400).json({ message: 'Preencha name, email e age corretamente' });
  }

  const trimmedName = String(name).trim();
  const trimmedEmail = String(email).trim();

  if (trimmedName.length < 3 || !trimmedEmail.includes('@')) {
    return res.status(400).json({ message: 'Nome ou email inválidos' });
  }

  const newUser = store.add({ name: trimmedName, email: trimmedEmail, age });

  res.status(201).json({ message: 'Usuário cadastrado com sucesso!', user: newUser });
});

app.use((req, res) => {
  res.status(404).json({ message: 'Rota não encontrada' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});

const express = require('express');
const app = express();

app.use(express.json());

let filmes = [
    { id: 1, nome: "Matrix", nota: 9, categoria: "Ficção Científica" },
    { id: 2, nome: "Titanic", nota: 8, categoria: "Romance" },
    { id: 3, nome: "Batman: O Cavaleiro das Trevas", nota: 10, categoria: "Ação" },
    { id: 4, nome: "Inception", nota: 9, categoria: "Ficção Científica" },
    { id: 5, nome: "O Senhor dos Anéis: O Retorno do Rei", nota: 10, categoria: "Fantasia" },
    { id: 6, nome: "Clube da Luta", nota: 8.8, categoria: "Drama" },
    { id: 7, nome: "Pulp Fiction", nota: 8.9, categoria: "Crime" },
    { id: 8, nome: "Forrest Gump", nota: 8.8, categoria: "Drama" },
    { id: 9, nome: "Interstellar", nota: 8.6, categoria: "Ficção Científica" },
    { id: 10, nome: "Gladiador", nota: 8.5, categoria: "Ação" }
];

let proximoId = 11;

app.get('/api/filmes', (req, res) => {
    res.json(filmes);
});

app.get('/api/filmes/:id', (req, res) => {
    const filme = filmes.find(f => f.id === parseInt(req.params.id));
    if (!filme) return res.status(404).json({ erro: "Não encontrado" });
    res.json(filme);
});

app.post('/api/filmes', (req, res) => {
    const { nome, nota, categoria } = req.body;

    if (!nome || nota === undefined || !categoria) {
        return res.status(400).json({ erro: "Campos obrigatórios: nome, nota, categoria" });
    }

    if (typeof nota !== 'number') {
        return res.status(400).json({ erro: "Nota deve ser um número" });
    }

    if (nota < 0 || nota > 10) {
        return res.status(400).json({ erro: "Nota deve estar entre 0 e 10" });
    }

    if (nome.length < 2) {
        return res.status(400).json({ erro: "Nome muito curto" });
    }

    const novoFilme = {
        id: proximoId++,
        nome,
        nota,
        categoria
    };

    filmes.push(novoFilme);

    res.status(201).json(novoFilme);
});

app.put('/api/filmes/:id', (req, res) => {
    const filme = filmes.find(f => f.id === parseInt(req.params.id));
    if (!filme) return res.status(404).json({ erro: "Não encontrado" });
    
    const { nome, nota, categoria } = req.body;
    if (!nome || nota === undefined || !categoria) {
        return res.status(400).json({ erro: "Campos obrigatórios faltando" });
    }
    
    filme.nome = nome;
    filme.nota = nota;
    filme.categoria = categoria;
    res.json(filme);
});

app.delete('/api/filmes/:id', (req, res) => {
    const index = filmes.findIndex(f => f.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ erro: "Não encontrado" });
    
    filmes.splice(index, 1);
    res.status(204).send();
});

app.listen(3000, () => console.log('🚀 API CRUD completa na porta 3000'));
# API de Produtos (Filmes)

**Aluno:** Daniel de Sales Bernardino  
**Matrícula:** 251041089

---

## Endpoints

* **GET /api/filmes** → lista todos os produtos cadastrados
* **GET /api/filmes/:id** → busca produto por ID
* **POST /api/filmes** → cria novo produto
* **PUT /api/filmes/:id** → atualiza um produto existente
* **DELETE /api/filmes/:id** → remove um produto por ID

---

## Exemplos de produtos no sistema

* Matrix (Ficção Científica, 9)
* Titanic (Romance, 8)
* Batman: O Cavaleiro das Trevas (Ação, 10)
* Inception (Ficção Científica, 9)
* O Senhor dos Anéis: O Retorno do Rei (Fantasia, 10)
* Gladiador (Ação, 8.5)

---

## Testes realizados

* **GET todos:** retorno da lista completa de filmes
* **GET por ID:** busca funcional e tratamento de erro 404
* **POST sucesso:** criação de novos registros com ID incremental
* **POST erro (validação):** bloqueio de notas fora do intervalo e nomes curtos
* **PUT:** atualização de dados de registros existentes
* **DELETE:** remoção de itens e verificação de persistência

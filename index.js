const express = require('express');
const Joi = require('joi');

const app = express();
const PORT = 8000;

app.use(express.json());

let books = require('./books.json');

const bookSchema = Joi.object({
  title: Joi.string().required(),
  author: Joi.string().required(),
  genre: Joi.string().required(),
  year: Joi.number().integer().required(),
  available: Joi.boolean(),
});

// GET /api/books — all books, with optional ?genre= and ?sort=year filters
app.get('/api/books', (req, res) => {
  let result = [...books];

  if (req.query.genre) {
    result = result.filter(b => b.genre === req.query.genre);
  }

  if (req.query.sort === 'year') {
    result.sort((a, b) => a.year - b.year);
  }

  res.json(result);
});

// GET /api/books/:id — single book by id
app.get('/api/books/:id', (req, res) => {
  const book = books.find(b => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ code: 'not_found' });
  res.json(book);
});

// POST /api/books — create a book (Joi validation)
app.post('/api/books', (req, res) => {
  const { error, value } = bookSchema.validate(req.body);
  if (error) return res.status(400).json({ code: 'bad_request' });

  const newBook = { id: books.length ? Math.max(...books.map(b => b.id)) + 1 : 1, ...value };
  books.push(newBook);
  res.status(201).json(newBook);
});

// PUT /api/books/:id — partial update
app.put('/api/books/:id', (req, res) => {
  const idx = books.findIndex(b => b.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ code: 'not_found' });

  books[idx] = { ...books[idx], ...req.body };
  res.json(books[idx]);
});

// DELETE /api/books/:id
app.delete('/api/books/:id', (req, res) => {
  const idx = books.findIndex(b => b.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ code: 'not_found' });

  books.splice(idx, 1);
  res.json({ message: 'Book deleted successfully' });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

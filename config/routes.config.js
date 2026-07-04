// Route configuration — maps HTTP methods + URL patterns to controller actions.
// Keeping routes here separates navigation concerns from business logic.

const express = require("express");
const books = require("../controllers/book.controller");

// express.Router() creates a mini-app that can hold its own middleware and routes
const router = express.Router();

// POST   /api/books        → create a new book
router.post("/api/books", books.create);

// GET    /api/books        → list all books (supports ?genre= and ?sort=year)
router.get("/api/books", books.list);

// GET    /api/books/:id    → get a single book by its numeric id
router.get("/api/books/:id", books.detail);

// PUT    /api/books/:id    → replace/update a book's fields
router.put("/api/books/:id", books.update);

// DELETE /api/books/:id    → remove a book from the collection
router.delete("/api/books/:id", books.delete);

module.exports = router;

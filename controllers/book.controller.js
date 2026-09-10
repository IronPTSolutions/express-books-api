// Controller layer — handles HTTP request/response logic for the Book resource.
// Controllers receive req/res from the router, call the Model for data operations,
// and send back the appropriate HTTP response. They contain NO business logic.

const Book = require("../models/book.model");

// POST /api/books
// Delegates creation to the model; if validation fails the model throws and we return 400.
module.exports.create = async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.json(book);
  } catch (err) {
    // Joi validation errors are caught here and returned as 400 Bad Request
    res.status(400).json(err);
  }
};

// GET /api/books
// Passes the full query string to the model so it can apply filters/sorting.
// req.query is an object: e.g. { genre: "sci-fi", sort: "year" }
module.exports.list = async (req, res) => {
  const books = await Book.find(req.query);
  res.json(books);
};

// GET /api/books/:id
// req.params.id comes as a string — the model handles the type conversion.
module.exports.detail = async (req, res) => {
  const book = await Book.findById(req.params.id);

  // 404 when the model returns null (id not found)
  if (!book) {
    return res.status(404).json({ error: "not_found" });
  }

  res.json(book);
};

// PUT /api/books/:id
// Sends the partial body to the model, which merges it with the existing record.
module.exports.update = async (req, res) => {
  const book = await Book.findByIdAndUpdate(req.params.id, req.body);

  if (!book) {
    return res.status(404).json({ error: "not_found" });
  }

  res.json(book);
};

// DELETE /api/books/:id
// 204 No Content is the conventional response for a successful deletion.
module.exports.delete = async (req, res) => {
  const book = await Book.findByIdAndDelete(req.params.id);

  if (!book) {
    return res.status(404).json({ error: "not_found" });
  }

  res.status(204).send();
};

// Model layer — owns all data access and business logic for the Book resource.
// The controller never touches the books array directly; it always goes through this class.
// This mirrors how a Mongoose model works: static methods instead of querying the DB.

const Joi = require("joi");

// In-memory data store loaded from books.json.
// NOTE: changes are lost on server restart — there is no persistent database here.
const books = require("../books.json");

// Joi schema — defines the shape and rules for a valid book object.
// .required() means the field must be present and non-empty on creation.
const bookSchema = Joi.object({
  title: Joi.string().required(),
  author: Joi.string().required(),
  genre: Joi.string().required(),
  year: Joi.number().integer().required(),
  available: Joi.boolean(), // optional field — defaults to undefined if not provided
});

class Book {
  // Return all books, optionally filtered by genre and/or sorted by year.
  // query mirrors req.query: { genre?: string, sort?: string }
  static find(query) {
    let result = [...books]; // shallow copy so we don't mutate the original array

    // Filter by exact genre match when the query param is present
    if (query.genre) {
      result = result.filter((b) => b.genre === query.genre);
    }

    // Sort ascending by year when ?sort=year is passed
    if (query.sort === "year") {
      result.sort((a, b) => a.year - b.year);
    }

    return result;
  }

  // Find a single book by its numeric id.
  // id arrives as a string from req.params, so we coerce it with +id.
  // Returns undefined (falsy) when no match is found — the controller handles the 404.
  static findById(id) {
    const book = books.find((b) => b.id === +id);
    return book;
  }

  // Validate the request body with Joi, then push a new book into the in-memory array.
  // Throws on validation failure so the controller can catch it and return 400.
  static create(body) {
    const { error, value } = bookSchema.validate(body);

    if (error) {
      throw new Error(error.details);
    }

    // Generate a new id: take the current maximum and add 1.
    // The ternary guards against an empty array where Math.max would return -Infinity.
    const newBook = {
      id: books.length ? Math.max(...books.map((b) => b.id)) + 1 : 1,
      ...value, // spread the validated (and Joi-sanitised) fields
    };

    books.push(newBook);

    return newBook;
  }

  // Find a book by id and merge the new fields with the existing record (partial update).
  // Returns null when the id is not found — the controller handles the 404.
  static findByIdAndUpdate(id, body) {
    const idx = books.findIndex((b) => b.id === +id);

    if (idx === -1) {
      return null;
    }

    // Object spread: existing fields are overwritten by incoming body fields
    books[idx] = { ...books[idx], ...body };

    return books[idx];
  }

  // Remove a book from the array by id using splice.
  // Returns null regardless — the controller always responds with 204 No Content.
  static findByIdAndDelete(id) {
    const idx = books.findIndex((b) => b.id === Number(id));
    if (idx === -1) {
      return null;
    }

    // splice(idx, 1) removes exactly one element at position idx
    books.splice(idx, 1);

    return null;
  }
}

module.exports = Book;

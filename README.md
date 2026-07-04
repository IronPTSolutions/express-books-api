# Express Books API

REST API built with Node.js and Express to practise `req.params`, `req.query`, and `req.body`.

## Setup

```bash
npm install
npm run dev
```

The server starts on `http://localhost:8000`.

## Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| GET | `/api/books` | Returns all books |
| GET | `/api/books?genre=sci-fi` | Filters by genre |
| GET | `/api/books?sort=year` | Sorts by year (ascending) |
| GET | `/api/books?genre=sci-fi&sort=year` | Filter + sort combined |
| GET | `/api/books/:id` | Returns a single book by id |
| POST | `/api/books` | Creates a new book |
| PUT | `/api/books/:id` | Partially updates a book |
| DELETE | `/api/books/:id` | Deletes a book |

## POST body (required fields)

```json
{
  "title": "Refactoring",
  "author": "Martin Fowler",
  "genre": "programming",
  "year": 1999
}
```

## HTTP status codes

| Status | Meaning |
|--------|---------|
| 200 | OK |
| 201 | Created |
| 400 | Bad request — missing required field |
| 404 | Book not found |

## Notes

- Changes to the `books` array are in-memory only and reset on server restart.
- Validation on POST uses [Joi](https://joi.dev/).
- `node --watch` (Node 18+) is used instead of nodemon.

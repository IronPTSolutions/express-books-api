// Entry point — creates the Express app, registers global middleware,
// mounts the router, and starts the HTTP server.

const express = require("express");

// Create the Express application instance
const app = express();
const PORT = 8000;

// Middleware: parse incoming JSON request bodies so req.body is available
app.use(express.json());

// Mount the centralised router — all /api/* routes are defined in routes.config.js
const router = require("./config/routes.config");
app.use(router);

// Start the server and confirm the port in the console
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`),
);

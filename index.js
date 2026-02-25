// index.js

// Import express
const express = require("express");

// Create express app
const app = express();

// Middleware to parse JSON body
app.use(express.json());

// Define port
const PORT = 8000;

const { pool } = require("./src/db");
const { v4: uuidv4 } = require("uuid");

/*
========================================
 BASIC ROUTES (NO ARCHITECTURE YET)
========================================
*/

// Root route
app.get("/", (req, res) => {
  res.send("App is running on port 8000");
});

// Simple GET route
app.get("/hello", (req, res) => {
  res.json({
    message: "Hello World",
  });
});

// Example: Query parameter
// http://localhost:8000/greet?name=John
app.get("/greet", (req, res) => {
  const name = req.query.name;

  res.json({
    message: `Hello ${name || "Guest"}`,
  });
});

// Example: Route parameter
// http://localhost:8000/users/123
app.get("/users/:id", (req, res) => {
  const id = req.params.id;

  res.json({
    message: `User ID is ${id}`,
  });
});

// Example: POST request
app.post("/data", (req, res) => {
  const bodyData = req.body;

  res.json({
    message: "Data received successfully",
    data: bodyData,
  });
});

app.post("/todo", async (req, res) => {
  //   const { title, description } = req.body;

  //   const id = uuidv4();

  //   const result = await pool.query(
  //     "INSERT INTO todos (id, title, description) VALUES ($1, $2, $3) RETURNING *",
  //     [id, title, description],
  //   );
  //     return result.rows[0];

  try {
    const { title, description } = req.body;
    console.log(req);
    const id = uuidv4();

    const result = await pool.query(
      "INSERT INTO todo (id, title, description) VALUES ($1, $2, $3) RETURNING *",
      [id, title, description],
    );

    console.log(result);

    // Send the created todo back to client
    res.status(201).json({
      success: true,
      data: result.rows[0],
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is listening on http://localhost:${PORT}`);
});

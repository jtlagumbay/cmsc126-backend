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

const router = require("./router");
const { dailyTaskCounterJob } = require("./src/cron/taskCounter");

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
  const bodyData = req.body.id;

  res.json({
    message: "Data received successfully",
    data: bodyData,
  });
});

app.post("/todo", async (req, res) => {
  try {
    const { updateId, title, description, isCompleted, isDeleted } = req.body;
    console.log(req);

    const id = uuidv4();

    const result = await pool.query(
      "INSERT INTO todo (id, title, description, is_completed, is_deleted) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [id, title, description, isCompleted, isDeleted],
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

app.get("/todo", async (req, res) => {
  const isDeletedOnly = req.query.isDeletedOnly;

  const id = req.params.id;
  const result = await pool.query("SELECT * FROM todo WHERE is_deleted = $1", [
    isDeletedOnly,
  ]);

  res.status(200).json(result.rows);
});

app.use("/api", router);
dailyTaskCounterJob.start();
// Start server
app.listen(PORT, () => {
  console.log(`Server is listening on http://localhost:${PORT}`);
});

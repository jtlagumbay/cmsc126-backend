const { pool } = require("../../db");
const { v4: uuidv4 } = require("uuid");

const createTodo = async ({ title, description }) => {
  const id = uuidv4();

  const result = await pool.query(
    "INSERT INTO todo (id, title, description) VALUES ($1, $2, $3) RETURNING *",
    [id, title, description],
  );

  return result.rows[0];
};

const getTodo = async () => {
  return await pool.query("SELECT * FROM todo");
};

module.exports = { createTodo, getTodo };

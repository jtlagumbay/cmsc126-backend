const todoService = require("./todo.service");

const createTodo = async (req, res) => {
  try {
    const { title, description } = req.body;

    const todo = await todoService.createTodo({ title, description });

    res.status(201).json({ success: true, data: todo });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};

const getTodo = async (req, res) => {
  try {
    const todo = await todoService.getTodo();

    res.status(201).json({ data: todo });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};

module.exports = { createTodo, getTodo };

const express = require("express");
const router = express.Router();

const todoController = require("./todo.controller");
const { validateCreateTodo } = require("./todo.validator");

router.post("/create", validateCreateTodo, todoController.createTodo);

module.exports = router;

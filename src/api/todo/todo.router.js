const express = require("express");
const router = express.Router();

const todoController = require("./todo.controller");
const { validateCreateTodo } = require("./todo.validator");

router.post("/", validateCreateTodo, todoController.createTodo);
router.get("/", todoController.getTodo);

module.exports = router;

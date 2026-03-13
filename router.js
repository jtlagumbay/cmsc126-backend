const express = require("express");

const router = express.Router();

const todoRouter = require("./src/api/todo/todo.router");

router.use("/todo", todoRouter);

module.exports = router;

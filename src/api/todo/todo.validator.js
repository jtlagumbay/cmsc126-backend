const validateCreateTodo = (req, res, next) => {
  const { title, description } = req.body;

  if (!title || typeof title !== "string" || title.trim() === "") {
    return res
      .status(400)
      .json({
        success: false,
        error: "Title is required and must be a non-empty string.",
      });
  }

  if (description !== undefined && typeof description !== "string") {
    return res
      .status(400)
      .json({ success: false, error: "Description must be a string." });
  }

  req.body.title = title.trim();
  if (description) req.body.description = description.trim();

  next();
};

module.exports = { validateCreateTodo };

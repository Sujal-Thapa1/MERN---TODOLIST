const router = require("express").Router();
const Todo = require("../models/Todo.js");

// Get all todos
router.get("/", async (req, res) => {
  try {
    const todos = await Todo.find();
    res.json(todos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create a new todo
router.post("/", async (req, res) => {
  const todo = new Todo({
    text: req.body.text,
  });
  try {
    const newTodo = await todo.save();
    res.status(201).json(newTodo);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Get, update, or delete a single todo
router
  .route("/:id")
  .get(async (req, res) => {
    try {
      const todo = await Todo.findById(req.params.id);
      if (todo == null) {
        return res.status(404).json({ message: "Cannot find todo" });
      }
      res.json(todo);
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
  })
  .put(async (req, res) => {
    try {
      const todo = await Todo.findById(req.params.id);
      if (todo == null) {
        return res.status(404).json({ message: "Cannot find todo" });
      }
      if (req.body.text != null) {
        todo.text = req.body.text;
      }
      if (req.body.completed != null) {
        todo.completed = req.body.completed;
      }
      const updatedTodo = await todo.save();
      res.json(updatedTodo);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  })
  .delete(async (req, res) => {
    try {
      const todo = await Todo.findById(req.params.id);
      if (todo == null) {
        return res.status(404).json({ message: "Cannot find todo" });
      }
      await todo.deleteOne();
      res.json({ message: "Deleted todo" });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  });

module.exports = router;

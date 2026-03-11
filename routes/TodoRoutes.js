import express from "express";
import Todo from "../models/Todo.js";

const router = express.Router();

// ADD
router.post("/", async (req, res) => {
  const todo = await Todo.create({ title: req.body.title });
  res.json(todo);
});

// GET ALL
router.get("/", async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
});

// UPDATE
router.put("/:id", async (req, res) => {
  const updated = await Todo.findByIdAndUpdate(
    req.params.id,
    { title: req.body.title },
    { new: true }
  );
  res.json(updated);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
});

export default router;
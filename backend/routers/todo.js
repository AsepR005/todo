const express = require("express");
const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const t = require("../controllers/todoController");

router.get("/", auth, t.getTodos);
router.post("/", auth, t.createTodo);
router.put("/:id", auth, t.updateTodo);
router.delete("/:id", auth, t.deleteTodo);

module.exports = router;
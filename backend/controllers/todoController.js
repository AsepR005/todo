const Todo = require("../models/todoModel");

exports.getTodos = (req, res) => {
  Todo.getAll(req.user.id, (err, rows) => {
    res.json(rows);
  });
};

exports.createTodo = (req, res) => {
  Todo.create(req.user.id, req.body.title, () => {
    res.json({ message: "Todo added" });
  });
};

exports.updateTodo = (req, res) => {
  const { id } = req.params;
  const { completed } = req.body;

  Todo.updateTodo(id, completed, (err) => {
    if (err) {
      return res.status(500).json({ message: "Failed update todo" });
    }
    res.json({ message: "Todo updated" });
  });
};

exports.deleteTodo = (req, res) => {
  Todo.remove(req.params.id, req.user.id, () => {
    res.json({ message: "Todo deleted" });
  });
};

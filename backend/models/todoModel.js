const db2 = require("../config/db");

exports.getAll = (userId, cb) => {
  db2.query("SELECT * FROM todos WHERE user_id= ?", [userId], cb);
};

exports.create = (userId, title, cb) => {
  db2.query(
    "INSERT INTO todos (user_id,title) VALUES (?,?)",
    [userId, title],
    cb
  );
};

exports.updateTodo = (id, completed, callback) => {
  db2.query(
    "UPDATE todos SET completed = ? WHERE id = ?",
    [completed, id],
    callback
  );
};

exports.remove = (id, userId, cb) => {
  db2.query(
    "DELETE FROM todos WHERE id=? AND user_id=?",
    [id, userId],
    cb
  );
};

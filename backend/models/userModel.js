const db = require("../config/db");

exports.findByEmail = (email, cb) => {
  db.query("SELECT * FROM users WHERE email=?", [email], cb);
};

exports.create = (email, password, cb) => {
  db.query(
    "INSERT INTO users (email,password) VALUES (?,?)",
    [email, password],
    cb
  );
};

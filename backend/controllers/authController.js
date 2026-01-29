const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { secret } = require("../config/jwt");
const User = require("../models/userModel");

exports.register = (req, res) => {
  const { email, password } = req.body;
  const hash = bcrypt.hashSync(password, 10);

  User.create(email, hash, () => {
    res.json({ message: "Register success" });
  });
};

exports.login = (req, res) => {
  const { email, password } = req.body;

  User.findByEmail(email, (err, rows) => {
    if (!rows.length) return res.status(401).json({ message: "User not found" });

    const user = rows[0];
    if (!bcrypt.compareSync(password, user.password))
      return res.status(401).json({ message: "Wrong password" });

    const token = jwt.sign({ id: user.id }, secret);
    res.json({ token });
  });
};

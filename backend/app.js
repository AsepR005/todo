require("dotenv").config();
const express = require("express");
const cors = require("cors");
const PORT = process.env.PORT || 3000;

const authRouter = require("./routers/auth");
const todoRouter = require("./routers/todo");
const publicRouter = require("./routers/public");
const aiRouter = require("./routers/ai");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/auth", authRouter);
app.use("/todos", todoRouter);
app.use("/public", publicRouter);
app.use("/ai", aiRouter);

app.get("/", (req, res) => {
  res.json({ message: "Todo API running" });
});

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});

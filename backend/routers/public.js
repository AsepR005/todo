const router3 = require("express").Router();
const p = require("../controllers/publicController");

router3.get("/quote", p.quote);
module.exports = router3;

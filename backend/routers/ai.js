const router = require("express").Router();
const a = require("../controllers/aiController");

// POST /ai/recommend
router.post("/recommend", a.recommend);

module.exports = router;

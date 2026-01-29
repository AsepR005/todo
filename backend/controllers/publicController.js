const axios = require("axios");

exports.quote = async (req, res) => {
  const r = await axios.get("https://api.quotable.io/random");
  res.json({ quote: r.data.content });
};

const faqs = require("../data/faqs.json");

const getFAQs = (req, res) => {
  res.json(faqs);
};

module.exports = {
  getFAQs,
};
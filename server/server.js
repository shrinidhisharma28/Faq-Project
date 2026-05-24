const express = require("express");
const cors = require("cors");

const faqRoutes = require("./routes/faqRoutes");

const app = express();

app.use(cors());

app.use("/api/faqs", faqRoutes);

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
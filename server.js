const express = require("express");
const cors = require("cors");
require('dotenv').config();
const leadRoutes = require("./routes/leadRoutes");
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Mini CRM Backend Running");
});
app.use("/api/leads", leadRoutes);

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const express = require("express");
const cors = require("cors");
const db = require("./config/db");

const threatRoutes = require("./routes/threatRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", threatRoutes);

app.get("/", (req, res) => {
  res.send("Backend Running Successfully");
});

const PORT = 8000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const issueRoutes = require("./routes/issueRoutes");
const projectRoutes = require("./routes/projectRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/issues", issueRoutes);
app.use("/projects", projectRoutes);
app.use("/users", userRoutes);

app.get("/", (req, res) => {
  res.send("AI Issue Tracker Backend is running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
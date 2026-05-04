const express = require("express");
const pool = require("../config/db");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, async (req, res) => {
  try {
    const { name, description } = req.body;

    const newProject = await pool.query(
      "INSERT INTO projects (id, name, description, createdAt) VALUES ($1, $2, $3, $4) RETURNING *",
      [Date.now(), name, description, new Date()]
    );

    res.json(newProject.rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

router.get("/", authMiddleware, async (req, res) => {
  try {
    const projects = await pool.query("SELECT * FROM projects");
    res.json(projects.rows);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
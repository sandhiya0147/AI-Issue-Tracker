const express = require("express");
const pool = require("../config/db");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, async (req, res) => {
  try {
    const { title, description, priority, projectId } = req.body;

    const newIssue = await pool.query(
      "INSERT INTO issues (id, title, description, priority, status, projectId) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *",
      [Date.now(), title, description, priority, "open", projectId]
    );

    res.json(newIssue.rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

router.get("/", authMiddleware, async (req, res) => {
  try {
    const issues = await pool.query("SELECT * FROM issues");
    res.json(issues.rows);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

router.get("/stats/dashboard", authMiddleware, async (req, res) => {
  try {
    const totalIssues = await pool.query("SELECT COUNT(*) FROM issues");

    const openIssues = await pool.query(
      "SELECT COUNT(*) FROM issues WHERE status = 'open'"
    );

    const completedIssues = await pool.query(
      "SELECT COUNT(*) FROM issues WHERE status = 'done'"
    );

    res.json({
      totalIssues: Number(totalIssues.rows[0].count),
      openIssues: Number(openIssues.rows[0].count),
      completedIssues: Number(completedIssues.rows[0].count),
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

router.get("/project/:projectId", authMiddleware, async (req, res) => {
  try {
    const { projectId } = req.params;

    const issues = await pool.query(
      "SELECT * FROM issues WHERE projectId = $1",
      [projectId]
    );

    res.json(issues.rows);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, priority, status } = req.body;

    const updated = await pool.query(
      `UPDATE issues
       SET title = COALESCE($1, title),
           description = COALESCE($2, description),
           priority = COALESCE($3, priority),
           status = COALESCE($4, status)
       WHERE id = $5
       RETURNING *`,
      [title, description, priority, status, id]
    );

    if (updated.rows.length === 0) {
      return res.status(404).json({ message: "Issue not found" });
    }

    res.json(updated.rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await pool.query(
      "DELETE FROM issues WHERE id = $1 RETURNING *",
      [id]
    );

    if (deleted.rows.length === 0) {
      return res.status(404).json({ message: "Issue not found" });
    }

    res.json({ message: "Issue deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
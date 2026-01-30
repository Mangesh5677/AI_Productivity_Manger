const express = require("express");
const router = express.Router();
const Task = require("../models/Task");


// TEST ROUTE (important)
router.get("/test", (req, res) => {
  res.send("Task route working");
});

// ADD TASK
router.post("/", async (req, res) => {
  try {
    const task = new Task({
      title: req.body.title,
    });
    await task.save();
    res.json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET ALL TASKS
router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router; // ✅ THIS LINE IS CRITICAL

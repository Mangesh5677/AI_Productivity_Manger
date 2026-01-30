const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// CONNECT DATABASE
connectDB();

app.use(cors());
app.use(express.json());

// ROUTES
app.use("/tasks", require("./routes/taskRoutes"));

app.get("/", (req, res) => {
  res.send("Backend is running");
});

// This goes in VS Code in your server file
app.post("/tasks", async (req, res) => {
  const newTask = new Task(req.body);
  await newTask.save();
  res.status(201).json(newTask);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});

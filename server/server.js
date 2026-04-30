const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// In-memory data
let tasks = [];
let id = 1;

// CREATE
app.post("/tasks", (req, res) => {
  const { title, description, volunteer } = req.body;

  const newTask = {
    id: id++,
    title,
    description,
    volunteer: volunteer || ""
  };

  tasks.push(newTask);
  res.json(newTask);
});

// READ ALL
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// READ ONE
app.get("/tasks/:id", (req, res) => {
  const task = tasks.find(t => t.id == req.params.id);
  res.json(task);
});

// UPDATE
app.put("/tasks/:id", (req, res) => {
  const { title, description, volunteer } = req.body;

  tasks = tasks.map(t =>
    t.id == req.params.id
      ? { ...t, title, description, volunteer }
      : t
  );

  res.json({ message: "Updated" });
});

// DELETE
app.delete("/tasks/:id", (req, res) => {
  tasks = tasks.filter(t => t.id != req.params.id);
  res.json({ message: "Deleted" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
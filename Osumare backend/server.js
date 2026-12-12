require("dotenv").config();

const express = require("express");
const path = require("node:path");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const frontendPath = path.resolve(__dirname, "..", "osumare frontend");

let tasks = [];
let nextTaskId = 1;
let leads = [];
let nextLeadId = 1;

app.disable("x-powered-by");
app.use(express.json({ limit: "16kb" }));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/tasks", (req, res) => {
  const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, Number.parseInt(req.query.limit, 10) || 10));
  const sortBy = req.query.sortBy === "title" ? "title" : "id";
  const order = req.query.order === "desc" ? -1 : 1;
  const search = typeof req.query.search === "string" ? req.query.search.trim().toLowerCase() : "";

  const filtered = tasks
    .filter((task) => !search || `${task.title} ${task.description}`.toLowerCase().includes(search))
    .sort((a, b) => (sortBy === "title"
      ? a.title.localeCompare(b.title) * order
      : (a.id - b.id) * order));
  const start = (page - 1) * limit;

  res.status(200).json({
    message: "Tasks retrieved successfully.",
    totalTasks: filtered.length,
    page,
    limit,
    totalPages: Math.ceil(filtered.length / limit),
    tasks: filtered.slice(start, start + limit),
  });
});

app.get("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ message: "Task ID must be a positive integer." });
  }
  const task = tasks.find((item) => item.id === id);
  if (!task) return res.status(404).json({ message: "Task not found." });
  return res.status(200).json({ message: "Task retrieved successfully.", task });
});

app.post("/tasks", (req, res) => {
  const { title, description } = req.body || {};
  if (typeof title !== "string" || !title.trim() || typeof description !== "string" || !description.trim()) {
    return res.status(400).json({ message: "Title and description are required." });
  }
  const task = { id: nextTaskId++, title: title.trim(), description: description.trim() };
  tasks.push(task);
  return res.status(201).json({ message: "Task created successfully.", task });
});

app.put("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ message: "Task ID must be a positive integer." });
  }
  const task = tasks.find((item) => item.id === id);
  if (!task) return res.status(404).json({ message: "Task not found." });
  const { title, description } = req.body || {};
  if (typeof title !== "string" || !title.trim() || typeof description !== "string" || !description.trim()) {
    return res.status(400).json({ message: "Title and description are required." });
  }
  task.title = title.trim();
  task.description = description.trim();
  return res.status(200).json({ message: "Task updated successfully.", task });
});

app.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ message: "Task ID must be a positive integer." });
  }
  const index = tasks.findIndex((item) => item.id === id);
  if (index < 0) return res.status(404).json({ message: "Task not found." });
  const [task] = tasks.splice(index, 1);
  return res.status(200).json({ message: "Task deleted successfully.", task });
});

app.post("/api/contact", (req, res) => {
  const { name, phone, email, message } = req.body || {};
  const validEmail = typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const validPhone = typeof phone === "string" && /^[0-9+\s().-]{8,20}$/.test(phone.trim());
  if (typeof name !== "string" || !name.trim() || !validPhone || !validEmail || typeof message !== "string" || !message.trim()) {
    return res.status(400).json({ message: "Please provide a name, valid phone number, email address, and message." });
  }
  const lead = {
    id: nextLeadId++,
    name: name.trim().slice(0, 120),
    phone: phone.trim(),
    email: email.trim().toLowerCase(),
    message: message.trim().slice(0, 5000),
    createdAt: new Date().toISOString(),
  };
  leads.push(lead);
  return res.status(201).json({ message: "Thanks for getting in touch. Our team will contact you soon." });
});

app.use("/api", (req, res) => res.status(404).json({ message: "API route not found." }));
app.use("/tasks", (req, res) => res.status(404).json({ message: "Task route not found." }));
app.use(express.static(frontendPath, { extensions: ["html"] }));

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ message: "Invalid JSON request body." });
  }
  if (err.type === "entity.too.large") {
    return res.status(413).json({ message: "Request body is too large." });
  }
  console.error(err);
  return res.status(500).json({ message: "Internal server error." });
});

if (require.main === module) {
  app.listen(PORT, () => console.log(`Osumare website and API running at http://localhost:${PORT}`));
}

module.exports = app;

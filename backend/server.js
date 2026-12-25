const express = require("express");
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

let students = [];

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Student API is running" });
});

app.get("/api/students", (req, res) => {
  res.json(students);
});

app.post("/api/students", (req, res) => {
  const name = String(req.body.name || "").trim();
  const department = String(req.body.department || "").trim();

  if (!name || !department) {
    return res.status(400).json({ message: "Name and department are required." });
  }

  const student = { id: Date.now(), name, department };
  students.push(student);
  res.status(201).json(student);
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Backend running on port ${PORT}`);
});

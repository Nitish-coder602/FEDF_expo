// ---- BACKEND CODE FOR gyani.html ----
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Temporary in-memory user storage (replace with DB later)
let users = [];
let leaderboard = [];

// Signup endpoint
app.post("/api/signup", (req, res) => {
  const { name, email, password, language } = req.body;
  const existing = users.find(u => u.email === email);
  if (existing) return res.status(400).json({ message: "User already exists" });

  const newUser = { name, email, password, language, points: 0 };
  users.push(newUser);
  leaderboard.push({ name, language, points: 0 });
  res.json({ success: true, user: newUser });
});

// Login endpoint
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ message: "Invalid credentials" });
  res.json({ success: true, user });
});

// Update points
app.post("/api/update-points", (req, res) => {
  const { email, points } = req.body;
  const user = users.find(u => u.email === email);
  if (!user) return res.status(404).json({ message: "User not found" });
  user.points += points;

  // update leaderboard
  const entry = leaderboard.find(l => l.name === user.name);
  if (entry) entry.points = user.points;

  res.json({ success: true, points: user.points });
});

// Leaderboard
app.get("/api/leaderboard", (req, res) => {
  const sorted = leaderboard.sort((a, b) => b.points - a.points);
  res.json(sorted);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));

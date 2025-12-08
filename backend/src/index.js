const express = require("express");
const cors = require("cors");
const db = require("./db/database"); // Use centralized DB module
const fs = require("fs");
const path = require("path");

const AuthController = require("./controllers/AuthController");
const GoalRepository = require("./repositories/GoalRepository");
const MealRepository = require("./repositories/MealRepository");
const FoodEntryRepository = require("./repositories/FoodEntryRepository");

const app = express();
app.use(cors());
app.use(express.json());

// --- AUTH ---
app.post("/auth/register", AuthController.register);
app.post("/auth/login", AuthController.login);
app.get("/auth/me", authMiddleware, AuthController.profile);

// --- GOALS ---
app.get("/goals", authMiddleware, async (req, res) => {
  const goals = await GoalRepository.getGoals(req.userId);
  res.json(goals);
});

const schema = fs.readFileSync(path.resolve(__dirname, "db/schema.sql"), "utf-8");

db.serialize(() => {
  db.exec(schema, (err) => {
    if (err) console.error("Failed to initialize schema:", err);
    else console.log("Database schema initialized.");
  });
});

// --- FOOD ENTRIES ---
app.get("/entries/:mealId", authMiddleware, async (req, res) => {
  const list = await FoodEntryRepository.getEntries(req.params.mealId);
  res.json(list);
});

app.post("/entries", authMiddleware, async (req, res) => {
  const { mealId, name, calories, protein, carbs, fat } = req.body;
  await FoodEntryRepository.createEntry(mealId, name, calories, protein, carbs, fat);
  res.json({ success: true });
});

// Example route
app.get("/", (req, res) => {
  res.send("Backend Running");
});

app.listen(8000, () => console.log("Backend running on port 8000"));

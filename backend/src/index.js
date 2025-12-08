const express = require("express");
const cors = require("cors");
const db = require("./db/database"); // Use centralized DB module
const fs = require("fs");
const path = require("path");

const AuthController = require("./controllers/AuthController");
const GoalRepository = require("./repositories/GoalRepository");
const FoodRepository = require("./repositories/FoodRepository");
const MealRepository = require("./repositories/MealRepository");
const FoodEntryRepository = require("./repositories/FoodEntryRepository");
const authMiddleware = require("./middleware/authMiddleware");

const app = express();
app.use(cors());
app.use(express.json());

// ------------------------
// AUTH
// ------------------------
app.post("/auth/register", AuthController.register);
app.post("/auth/login", AuthController.login);
app.get("/auth/me", authMiddleware, AuthController.profile);

// ------------------------
// GOALS
// ------------------------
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

// ------------------------
// FOOD DATABASE
// ------------------------
app.get("/foods", authMiddleware, async (req, res) => {
  const foods = await FoodRepository.getAllFoods(req.userId);
  res.json(foods);
});

app.post("/foods/custom", authMiddleware, async (req, res) => {
  const food = await FoodRepository.createCustomFood(req.userId, req.body);
  res.json(food);
});

// ------------------------
// MEALS FOR DATE
// ------------------------
app.get("/meals/:date", authMiddleware, async (req, res) => {
  const { date } = req.params;

  let meals = await MealRepository.getMealsForDate(req.userId, date);
  if (meals.length === 0) {
    meals = await MealRepository.createMealsForDate(req.userId, date);
  }

  res.json(meals);
});

// ------------------------
// FOOD ENTRIES
// ------------------------
app.get("/entries/:mealId", authMiddleware, async (req, res) => {
  const items = await FoodEntryRepository.getEntries(req.params.mealId);
  res.json(items);
});

app.post("/entries", authMiddleware, async (req, res) => {
  const { mealId, foodId } = req.body;
  const entry = await FoodEntryRepository.addFoodToMeal(mealId, foodId);
  res.json(entry);
});


// ------------------------
// EXAMPLE ROUTE
// ------------------------
app.get("/", (req, res) => {
  res.send("Backend Running");
});

app.listen(8000, () => console.log("Backend running on port 8000"));

const FoodEntry = require("../models/FoodEntry");

exports.getEntries = async (req, res) => {
  const { mealId } = req.params;
  const entries = await FoodEntry.findAll({ where: { mealId } });
  res.json(entries);
};

exports.addFoodToMeal = async (req, res) => {
  const { mealId, foodId } = req.body;

  const foodEntry = await FoodEntry.create({ mealId, foodId });
  res.json(foodEntry);
};

const Meal = require("../models/Meal");
const MealFood = require("../models/MealFood");
const Food = require("../models/FoodEntry");

exports.getMealsForDate = async (req, res) => {
  const { userId, date } = req.params;

  const meals = await Meal.findAll({ where: { userId, date } });
  if (meals.length === 0) {
    return res.status(404).json({ message: "No meals found for this date" });
  }

  res.json(meals);
};

exports.createMealsForDate = async (req, res) => {
  const { userId, date } = req.params;
  const { meals } = req.body;

  await Meal.destroy({ where: { userId, date } });

  meals.forEach(async (meal) => {
    const newMeal = await Meal.create({ name: meal.name, userId, date });

    meal.foods.forEach(async (food) => {
      const foodItem = await Food.findByPk(food.id);
      await MealFood.create({ mealId: newMeal.id, foodId: foodItem.id });
    });
  });

  res.json({ message: "Meals saved successfully!" });
};

const Food = require("../models/FoodEntry");

exports.getAllFoods = async (req, res) => {
  try {
    const foods = await Food.findAll({ where: { userId: req.userId } });
    res.json(foods);
  } catch (err) {
    res.status(500).json({ message: "Error fetching foods" });
  }
};

exports.createCustomFood = async (req, res) => {
  try {
    const { name, calories, protein, carbs, fat, sodium, sugar, serving } = req.body;
    const food = await Food.create({ 
      name, calories, protein, carbs, fat, sodium, sugar, serving, 
      userId: req.userId, 
      isCustom: true 
    });
    res.json(food);
  } catch (err) {
    res.status(500).json({ message: "Error creating custom food" });
  }
};

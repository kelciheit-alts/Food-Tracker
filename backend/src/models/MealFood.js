const { DataTypes } = require("sequelize");
const sequelize = require("../database");
const Meal = require("./Meal");
const Food = require("./FoodEntry");

const MealFood = sequelize.define("MealFood", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
});

Meal.belongsToMany(Food, { through: MealFood });
Food.belongsToMany(Meal, { through: MealFood });

module.exports = MealFood;
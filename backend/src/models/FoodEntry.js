class FoodEntry {
  constructor(id, meal_id, name, calories, protein, carbs, fat, sugar, sodium, serving) {
    this.id = id;
    this.meal_id = meal_id;
    this.name = name;
    this.calories = calories;
    this.protein = protein;
    this.carbs = carbs;
    this.fat = fat;
    this.sugar = sugar;
    this.sodium = sodium;
    this.serving = serving;
  }
}
module.exports = FoodEntry;
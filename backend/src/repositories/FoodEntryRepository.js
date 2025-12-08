const db = require("../db/database");

module.exports = {
  getEntries(mealId) {
    return db.all("SELECT * FROM food_entries WHERE meal_id = ?", [mealId]);
  },

  createEntry(mealId, name, calories, protein, carbs, fat) {
    return db.run(
      "INSERT INTO food_entries (meal_id, name, calories, protein, carbs, fat) VALUES (?, ?, ?, ?, ?, ?)",
      [mealId, name, calories, protein, carbs, fat]
    );
  }
};

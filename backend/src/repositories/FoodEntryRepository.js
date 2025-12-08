const db = require("../db/database");

module.exports = {
  getEntries(mealId) {
    return new Promise((resolve, reject) => {
      db.all(
        `
        SELECT food_entries.id AS entry_id, foods.* 
        FROM food_entries
        JOIN foods ON foods.id = food_entries.food_id
        WHERE meal_id = ?
        `,
        [mealId],
        (err, rows) => {
          if (err) reject(err);
          else resolve(rows);
        }
      );
    });
  },

  addFoodToMeal(mealId, foodId) {
    return new Promise((resolve, reject) => {
      db.run(
        `INSERT INTO food_entries (meal_id, food_id) VALUES (?, ?)`,
        [mealId, foodId],
        function (err) {
          if (err) reject(err);
          else resolve({ id: this.lastID });
        }
      );
    });
  }
};

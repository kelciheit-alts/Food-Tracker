const db = require("../db/database");

module.exports = {
  getAllFoods(userId) {
    return new Promise((resolve, reject) => {
      db.all(
        `
        SELECT * FROM foods 
        WHERE user_id IS NULL OR user_id = ?
        `,
        [userId],
        (err, rows) => {
          if (err) reject(err);
          else resolve(rows);
        }
      );
    });
  },

  createCustomFood(userId, food) {
    return new Promise((resolve, reject) => {
      db.run(
        `
        INSERT INTO foods 
        (name, calories, protein, carbs, fat, sodium, sugar, serving, user_id)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `,
        [
          food.name,
          food.calories,
          food.protein,
          food.carbs,
          food.fat,
          food.sodium,
          food.sugar,
          food.serving,
          userId
        ],
        function (err) {
          if (err) reject(err);
          else resolve({ id: this.lastID });
        }
      );
    });
  }
};

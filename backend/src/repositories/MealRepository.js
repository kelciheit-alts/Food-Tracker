const db = require("../db/database");

module.exports = {
  getMealsForDate(userId, date) {
    return new Promise((resolve, reject) => {
      db.all(
        `SELECT * FROM meals WHERE user_id = ? AND date = ?`,
        [userId, date],
        (err, rows) => {
          if (err) reject(err);
          else resolve(rows);
        }
      );
    });
  },

  createMealsForDate(userId, date) {
    const mealNames = ["Breakfast", "Lunch", "Dinner", "Snacks"];

    return new Promise((resolve, reject) => {
      db.serialize(() => {
        mealNames.forEach((name) => {
          db.run(
            `INSERT INTO meals (user_id, date, name) VALUES (?, ?, ?)`,
            [userId, date, name]
          );
        });

        db.all(
          `SELECT * FROM meals WHERE user_id = ? AND date = ?`,
          [userId, date],
          (err, rows) => {
            if (err) reject(err);
            else resolve(rows);
          }
        );
      });
    });
  }
};

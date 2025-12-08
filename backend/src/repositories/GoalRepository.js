const db = require("../db/database");

module.exports = {
  getGoals(userId) {
    return db.get("SELECT * FROM user_goals WHERE user_id = ?", [userId]);
  },

  upsertGoals(userId, calories, protein, carbs, fat) {
    return db.run(
      `INSERT INTO user_goals (user_id, daily_calories, daily_protein, daily_carbs, daily_fat)
       VALUES (?, ?, ?, ?, ?)
       ON CONFLICT(user_id) DO UPDATE SET
         daily_calories = excluded.daily_calories,
         daily_protein = excluded.daily_protein,
         daily_carbs = excluded.daily_carbs,
         daily_fat = excluded.daily_fat`,
      [userId, calories, protein, carbs, fat]
    );
  }
};


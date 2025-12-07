const db = require("../db/database");
const Task = require("../models/Task");

module.exports = {
  getAll() {
    return new Promise((resolve, reject) => {
      db.all("SELECT * FROM tasks", [], (err, rows) => {
        if (err) reject(err);
        resolve(rows.map(r => new Task(r.id, r.title, r.completed)));
      });
    });
  },

  create(title) {
    return new Promise((resolve, reject) => {
      db.run(
        "INSERT INTO tasks (title, completed) VALUES (?, 0)",
        [title],
        function (err) {
          if (err) reject(err);
          resolve(new Task(this.lastID, title, 0));
        }
      );
    });
  }
};

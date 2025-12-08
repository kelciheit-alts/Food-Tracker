const db = require("../db/database");

module.exports = {
  createUser(email, password_hash) {
    return db.run(
      "INSERT INTO users (email, password_hash) VALUES (?, ?)",
      [email, password_hash]
    );
  },

  findByEmail(email) {
    return db.get("SELECT * FROM users WHERE email = ?", [email]);
  },

  findById(id) {
    return db.get("SELECT * FROM users WHERE id = ?", [id]);
  }
};

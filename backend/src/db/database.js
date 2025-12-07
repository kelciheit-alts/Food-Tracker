const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// Path inside container, inside the mounted volume
const db = new sqlite3.Database(
  path.resolve(__dirname, "mydb.sqlite"), // src/db/mydb.sqlite
  (err) => {
    if (err) console.error("DB Error:", err);
    else console.log("SQLite connected.");
  }
);

module.exports = db;


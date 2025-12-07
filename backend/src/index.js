const express = require("express");
const db = require("./db/database"); // Use centralized DB module
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());

const schema = fs.readFileSync(path.resolve(__dirname, "db/schema.sql"), "utf-8");

db.serialize(() => {
  db.exec(schema, (err) => {
    if (err) console.error("Failed to initialize schema:", err);
    else console.log("Database schema initialized.");
  });
});


// Example route
app.get("/", (req, res) => {
  res.send("Backend Running");
});

app.listen(8000, () => console.log("Backend running on port 8000"));

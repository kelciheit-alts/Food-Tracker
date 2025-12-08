-- USERS
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- USER GOALS
CREATE TABLE IF NOT EXISTS user_goals (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    daily_calories INTEGER,
    daily_protein INTEGER,
    daily_carbs INTEGER,
    daily_fat INTEGER,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- ------------------------------
-- FOOD DATABASE (global + user custom)
-- ------------------------------
CREATE TABLE IF NOT EXISTS foods (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  calories INTEGER NOT NULL,
  protein REAL NOT NULL,
  carbs REAL NOT NULL,
  fat REAL NOT NULL,
  sodium REAL,
  sugar REAL,
  serving TEXT,
  user_id INTEGER, -- NULL for default foods  
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- ------------------------------
-- MEAL (breakfast, lunch, etc.)
-- ------------------------------
CREATE TABLE IF NOT EXISTS meals (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    date TEXT NOT NULL, -- YYYY-MM-DD
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- ------------------------------
-- FOOD ENTRIES (foods inside meals)
-- ------------------------------
CREATE TABLE IF NOT EXISTS food_entries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  meal_id INTEGER NOT NULL,
  food_id INTEGER NOT NULL,
  FOREIGN KEY (meal_id) REFERENCES meals(id),
  FOREIGN KEY (food_id) REFERENCES foods(id)
);
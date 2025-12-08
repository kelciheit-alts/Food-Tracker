# Project Information: #
--------------------
Project Name: Food Tracker

Project Members:
- Kelsie Caravateanu

# Project Overview: #
--------------------
# High-Level
                   ┌────────────────────────────┐
                   │        SQLite DB           │
                   │  (shared schema, not code) │
                   └───────────┬────────────────┘
                               │
                ┌──────────────┼──────────────┐
                ▼              ▼              ▼
       Shared Data Layer   iOS App         Web App
        (option A/B/C)      Swift           React
        Models + Repos      MVVM            MVVM
                │              │              │
                └──── Domain Logic (shared or duplicated) ────┘


# Branch:

project-root/
│
├── .devcontainer/
│   ├── devcontainer.json
│   └── Dockerfile
│
├── docker-compose.yml
│
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   ├── package-lock.json
│   ├── node_modules/
│   ├── src/
│   │   ├── index.js
│   │   ├── db/
│   │   │   ├── database.js
│   │   │   └── schema.sql
│   │   ├── middleware/
│   │   │   └── authMiddleware.js
│   │   ├── models/
│   │   │   └── FoodEntry.js
│   │   │   └── Goal.js
│   │   │   └── Meal.js
│   │   │   └── User.js
│   │   ├── repositories/
│   │   │   └── FoodEntryRepository.js
│   │   │   └── GoalRepository.js
│   │   │   └── MealRepository.js
│   │   │   └── UserRepository.js
│   │   └── controllers/
│   │       └── AuthController.js
│   │       └── FoodEntryController.js
│   │       └── GoalController.js
│   │       └── MealController.js
│   └── tests/
│
└── web-app/
│   ├── Dockerfile
│   ├── package.json
│   ├── packagelock.json
│   ├── index.html
│   ├── vite.config.ts
│   ├── node_modules/
│   └── src/
│       ├── data/
│       │   ├── models/DayMealData.ts
│       │   ├── models/FoodEntry.ts
│       │   ├── models/Meal.ts
│       │   ├── models/MealTemplate.ts
│       │   ├── models/User.ts
│       │   ├── models/UserGoals.ts
│       │   ├── repositories/authStorage.ts 
│       │   ├── repositories/goalStorage.ts 
│       │   ├── repositories/mealStorage.ts 
│       │   ├── repositories/mealTemplateStorage.ts 
│       │   └── api.ts
│       ├── styles/
│       │   └── global.css
│       ├── viewmodels/
│       │   └── CalendarPageVM.ts
│       │   └── DailyMealTrackerVM.ts
│       │   └── GoalsConfigVM.ts
│       │   └── HomePageVM.ts
│       │   └── LoginPageVM.ts
│       │   └── MealPageVM.ts
│       │   └── MealSectionVM.ts
│       │   └── NavigationVM.ts
│       │   └── SavedMealsPanelVM.ts
│       │   └── SignUpPageVM.ts
│       ├── views/
│       │   └── components/
│       │   │   └── figma/
│       │   │   └── ui/
│       │   │   └── CalendarPage.tsx
│       │   │   └── DailyMealTracker.tsx
│       │   │   └── ForgotPasswordPage.tsx
│       │   │   └── GoalsConfig.tsx
│       │   │   └── HomePage.tsx
│       │   │   └── LoginPage.tsx
│       │   │   └── MealPage.tsx
│       │   │   └── MealSection.tsx
│       │   │   └── Navigation.tsx
│       │   │   └── SavedMealPanel.tsx
│       │   │   └── SignUpPage.tsx
│       │   │   └── TaskList.tsx
│       └── App.tsx
│
└── ios-app/
    ├── TaskApp/
    │   ├── ContentView.swift
    │   ├── Models/
    │   │   └── Task.swift
    │   ├── ViewModels/
    │   │   └── TaskVM.swift
    │   └── Services/
    │       └── API.swift
    └── Package.swift


# Used Technologies:
List of main technologies, framework, or tools used in the project.
- Docker 29.0.1 or higher
	- Docker Desktop 4.52.0
	- Docker Compose 2.40.3
- Node 22.16.0
	- React (minimum version: 18.3.1)
	-
- PostgreSQL 17

Tools:
- Figma
- Canva
- ChapGPT
- Google Search Engine AI

# Implemented Features:
List of implemented functionalities and a brief explanation.
-
-
-
-
-
-

Other:
-
-
-

# Running the Project: #
--------------------

# API: #
--------------------
List of available APIs.

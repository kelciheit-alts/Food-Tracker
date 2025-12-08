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
```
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
│   ├── src/
│   │   ├── index.js
│   │   ├── db/
│   │   │   ├── database.js
│   │   │   └── schema.sql
│   │   ├── middleware/
│   │   │   └── authMiddleware.js
│   │   ├── models/
│   │   │   ├── FoodEntry.js
│   │   │   ├── Goal.js
│   │   │   ├── Meal.js
│   │   │   └── User.js
│   │   ├── repositories/
│   │   │   ├── FoodEntryRepository.js
│   │   │   ├── GoalRepository.js
│   │   │   ├── MealRepository.js
│   │   │   └── UserRepository.js
│   │   └── controllers/
│   │       ├── AuthController.js
│   │       ├── FoodEntryController.js
│   │       ├── GoalController.js
│   │       └── MealController.js
│   └── tests/
│
├── web-app/
│   ├── Dockerfile
│   ├── package.json
│   ├── package-lock.json
│   ├── index.html
│   ├── vite.config.ts
│   ├── src/
│   │   ├── data/
│   │   │   ├── models/
│   │   │   │   ├── DayMealData.ts
│   │   │   │   ├── FoodEntry.ts
│   │   │   │   ├── Meal.ts
│   │   │   │   ├── MealTemplate.ts
│   │   │   │   ├── User.ts
│   │   │   │   └── UserGoals.ts
│   │   │   ├── repositories/
│   │   │   │   ├── authStorage.ts
│   │   │   │   ├── goalStorage.ts
│   │   │   │   ├── mealStorage.ts
│   │   │   │   ├── mealTemplateStorage.ts
│   │   │   └── api.ts
│   │   ├── styles/
│   │   │   └── global.css
│   │   ├── viewmodels/
│   │   │   ├── CalendarPageVM.ts
│   │   │   ├── DailyMealTrackerVM.ts
│   │   │   ├── GoalsConfigVM.ts
│   │   │   ├── HomePageVM.ts
│   │   │   ├── LoginPageVM.ts
│   │   │   ├── MealPageVM.ts
│   │   │   ├── MealSectionVM.ts
│   │   │   ├── NavigationVM.ts
│   │   │   ├── SavedMealsPanelVM.ts
│   │   │   └── SignUpPageVM.ts
│   │   ├── views/
│   │   │   ├── components/
│   │   │   │   ├── figma/
│   │   │   │   ├── ui/
│   │   │   │   ├── CalendarPage.tsx
│   │   │   │   ├── DailyMealTracker.tsx
│   │   │   │   ├── ForgotPasswordPage.tsx
│   │   │   │   ├── GoalsConfig.tsx
│   │   │   │   ├── HomePage.tsx
│   │   │   │   ├── LoginPage.tsx
│   │   │   │   ├── MealPage.tsx
│   │   │   │   ├── MealSection.tsx
│   │   │   │   ├── Navigation.tsx
│   │   │   │   ├── SavedMealPanel.tsx
│   │   │   │   ├── SignUpPage.tsx
│   │   └── App.tsx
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
```


# Used Technologies:
List of main technologies, framework, or tools used in the project.
- Docker 29.0.1 or higher
	- Docker Desktop 4.52.0
	- Docker Compose 2.40.3
- Node 22.16.0
	- React (minimum version: 18.3.1)
	- Vite 6.3.5
- mySQLite

Tools:
- Figma
- Canva
- ChapGPT
- Google Search Engine AI

# Implemented Features:
List of implemented functionalities and a brief explanation.
- MVVM architecture (mostly)
- User Account: login, sign up, and forget password options (not fully implemented w/ very basic authentication) with local cache storage of data
- User Goals: tracks the max amount of a certain macronutrient that the user may want to consume in a day
- Meal Template: stores a list of food entries
- Food Entry: lists all food items stored in cache (with possible future backend wiring)
- Custom Food: create and add new food entries
- Day Meal Data: tracks all meals and their nutritional food components' values
- Save Meals: stores food and meals for future easy retrieval
- Memory/Cache: keeps track of data from the past 7 days for trends, and caches the rest for retrieval
- Date/Time: stores basic unix-time for calendar progression

Other:
- Calendar Navigation (broken ui)
- mySQLite database (not wired to ViewModel)
- Swift MVVM skeleton (possible future implementation)

# Running the Project: #
--------------------
To start project, navigate to root project folder via terminal and enter:
- docker-compose build
- docker-compose up

May need Node.js to be properly installed.
Frontend will be on (http://localhost:3000/)
Backend (not viewable atm) will be on (http://localhost:8000/)

# API: #
--------------------
List of available APIs.
- 

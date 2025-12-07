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
│   ├── src/
│   │   ├── index.js
│   │   ├── db/
│   │   │   ├── database.js
│   │   │   └── schema.sql
│   │   ├── models/
│   │   │   └── Task.js
│   │   ├── repositories/
│   │   │   └── TaskRepository.js
│   │   └── controllers/
│   │       └── TaskController.js
│   └── tests/
│
├── web-app/
│   ├── Dockerfile
│   ├── package.json
│   ├── public/
│   └── src/
│       ├── data/
│       │   ├── models/Task.ts
│       │   ├── repositories/TaskRepository.ts
│       │   └── api.ts
│       ├── viewmodels/
│       │   └── useTasksVM.ts
│       ├── views/
│       │   └── TaskList.tsx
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

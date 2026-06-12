# Feedback Board

A simple feedback management system built as an end-to-end technical assessment project.

## Screenshots

![submit-feedback image](frontend/public/images/submit-feedback.webp)
![feedbacks image](frontend/public/images/feedbacks.webp)

## Project Overview

Feedback Board is a lightweight application that allows users to submit feedback, review and manage submitted feedback.

### Features

#### User

* Submit feedback
* View feedbacks

### Feedback Statuses

* NEW
* IN_REVIEW
* RESOLVED

---

## Tech Stack

### Backend

* Python
* FastAPI
* SQLAlchemy
* SQLite
* Pydantic

### Frontend

* React
* Vite
* Tailwind CSS
* Axios

### DevOps

* Docker
* Docker Compose

---

## Project Structure

```text
feedback-board/

├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── database/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── main.py
│   ├── Dockerfile
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── features/
│   │   │   ├── feedbacks/
│   │   ├── lib/
│   │   ├── shared/
│   │   └── App.jsx
│   │   └── main.jsx
│   ├── Dockerfile
│   └── package.json
│
└── docker-compose.yml
```

---

## Database Design

### feedbacks

| Column     | Type     |
| ---------- | -------- |
| id         | Integer  |
| title      | String   |
| message    | Text     |
| status     | String   |
| created_at | DateTime |
| updated_at | DateTime |

---

## API Endpoints

### Create Feedback

```http
POST /api/feedbacks/create
```

---

### Get Feedbacks

```http
GET /api/feedbacks
```

---

### Update Feedback

```http
PATCH /api/feedbacks/update
```

---

## Docker Setup

Build and run the entire application:

```bash
docker compose up --build
```

---

## Local Setup

### Backend

```bash
cd backend

python -m venv .venv

.venv\Scripts\activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```

Backend runs on:

```text
http://localhost:8000
```

---

### Frontend

```bash
cd frontend

npm install

npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

## Technical Decisions

### Why FastAPI?

FastAPI was chosen because it provides:

* High performance
* Automatic API documentation
* Built-in validation through Pydantic
* Clean architecture for REST APIs

### Why SQLAlchemy?

SQLAlchemy provides:

* ORM abstraction
* Database portability
* Better maintainability compared to raw SQL

### Why SQLite?

SQLite was selected because:

* No additional setup is required
* Suitable for a small assessment project
* Fast local development

### Why React + Vite?

React provides a component-based architecture while Vite offers:

* Fast development server
* Optimized build process
* Excellent developer experience

### Why Service Layer?

Business logic was separated from API routes to:

* Improve maintainability
* Improve testability
* Keep route handlers lightweight
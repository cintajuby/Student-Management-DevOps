# Student Management System

A beginner-friendly full-stack application for a DevOps project.

## Technologies
- Frontend: HTML, CSS and JavaScript
- Backend: Node.js and Express
- Containers: Docker and Docker Compose
- CI: GitHub Actions (to be configured in the next project step)
- Deployment target: AWS EC2 (to be configured)

## Project structure
- `frontend/` - browser interface and Nginx reverse-proxy configuration
- `backend/` - Express API
- `docker-compose.yml` - runs both containers

## Run locally with Docker
Install Docker Desktop, open a terminal in this folder, and run:

```bash
docker compose up -d --build
```

Open http://localhost:8080

To stop:

```bash
docker compose down
```

## API
- `GET /api/health` - health check
- `GET /api/students` - list students
- `POST /api/students` - add a student (JSON: `{"name":"Anu","department":"Computer Science"}`)

## Note
Student records are stored in backend memory and reset when the backend container restarts. This starter project does not yet include the GitHub Actions deployment workflow or AWS resources.

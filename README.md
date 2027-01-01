# DevOps Practice App: Task Manager

A deliberately simple Node.js app (Express API + plain HTML/CSS/JS frontend)
used to learn DevOps step by step.

## Run locally

```bash
cd backend
npm install
npm start
```

Open http://localhost:3000

## API

| Method | Path             | Description     |
|--------|------------------|-----------------|
| GET    | /health          | Health check    |
| GET    | /api/tasks       | List tasks      |
| POST   | /api/tasks       | Create a task   |
| PUT    | /api/tasks/:id   | Update a task   |
| DELETE | /api/tasks/:id   | Delete a task   |

## Roadmap

1. Git & GitHub  2. Tests & lint  3. Docker  4. Docker Compose
5. CI  6. CD  7. Cloud deploy  8. Terraform  9. Kubernetes
10. Monitoring  11. Security

## Run with Docker (Stage 3 and 4)

```bash
# Build and start both containers
docker compose up -d --build

# Open the app
http://localhost:8080        # frontend (nginx) -> forwards /api to backend
http://localhost:3001/health # backend directly

# Look around
docker compose ps
docker compose logs -f backend
docker exec -it $(docker compose ps -q backend) sh

# Stop and remove
docker compose down
```

### Run the images by hand (to understand what Compose automates)

```bash
docker build -t task-backend:1.0 ./backend
docker run -d --name backend -p 3001:3000 task-backend:1.0
docker ps
docker logs backend
docker stop backend && docker rm backend
```

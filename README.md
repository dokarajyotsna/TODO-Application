# TODO Application

A full-stack TODO application with Spring Boot backend and React frontend.

## Backend
Spring Boot + H2 Database

### Run:

```
bash
cd todobackend
mvn spring-boot:run
```

Runs on http://localhost:8081

## Frontend
React

### Run:

```
bash
cd todo-frontend
npm install
npm start
```

Runs on http://localhost:3000

## API Endpoints

- `GET /api/todos` - Get all todos
- `POST /api/todos` - Create a todo
- `PUT /api/todos/{id}` - Update a todo
- `DELETE /api/todos/{id}` - Delete a todo

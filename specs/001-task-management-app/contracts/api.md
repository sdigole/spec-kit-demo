# Open API Contracts: Task Application

## REST Endpoints

### 1. `GET /api/tasks`
Retrieves a list of all current tasks.
- **QueryParams**: `?status=[Pending|In Progress|Completed]` (Optional), `?priority=[1-5]` (Optional)
- **Response**: `200 OK` (Array of Tasks)

### 2. `POST /api/tasks`
Creates a new task.
- **Body**: `{ "title": "...", "description": "...", "priority": X, "dueDate": "...", "status": "..." }`
- **Response Success**: `201 Created` with Task object
- **Response Error**: `400 Bad Request` mapping explicitly to RFC 7807

### 3. `PUT /api/tasks/{id}`
Updates an existing task completely.
- **Body**: Complete Task object mapping.
- **Response Success**: `200 OK` with updated Task object
- **Response Error**: `400 Bad Request` explicitly mapping to RFC 7807, or `404 Not Found` if missing.

### 4. `DELETE /api/tasks/{id}`
Permanently deletes the given task.
- **Response Success**: `204 No Content`
- **Response Error**: `404 Not Found`

---

## RFC 7807 Error Response Reference

The Spring MVC API will handle `MethodArgumentNotValidException` to serialize validation lists into a strict standard ProblemDetail mapping:

```json
{
  "type": "about:blank",
  "title": "Bad Request",
  "status": 400,
  "detail": "Invalid request content.",
  "instance": "/api/tasks",
  "errors": [
    { 
       "field": "title", 
       "message": "Title must not be empty" 
    },
    { 
       "field": "priority", 
       "message": "Priority must be between 1 and 5" 
    }
  ]
}
```

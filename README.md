# Student Management REST API (Node.js + Express.js + MySQL)

Week 3 Internship Project: A RESTful API for registering, retrieving, searching, updating, and deleting student records backed by MySQL.

## Endpoints
| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Verify API & MySQL database connectivity |
| `GET` | `/api/students` | List all students (supports `?search=`, `?course=`, `?status=`) |
| `GET` | `/api/students/:id` | Retrieve a single student by ID |
| `POST` | `/api/students` | Register a new student (with validation) |
| `PUT` | `/api/students/:id` | Update an existing student |
| `DELETE` | `/api/students/:id` | Delete a student |

## Setup
1. Import `schema.sql` into your MySQL server:
   ```bash
   mysql -u root -p < schema.sql
   ```
2. Copy `.env.example` to `.env` and fill in your MySQL credentials.
3. Install dependencies and start the server:
   ```bash
   npm install
   npm start
   ```
4. Import `postman_collection.json` into Postman to test all endpoints.

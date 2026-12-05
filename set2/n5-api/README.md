# N5: REST-style API (Students)

Name: Danica A. Cabuay | Section: IV-BSIT B | ELEC 3 - Node.js

Run: node index.js (server at http://localhost:3000)

The data is kept in an array inside the program, starting with three students.
Each student has id, name and course. Every response is JSON.

| Method | Endpoint | What it does | Success status |
| --- | --- | --- | --- |
| GET | /api/students | Returns all students | 200 |
| GET | /api/students/:id | Returns one student, or a 404 message if the id does not exist | 200 / 404 |
| POST | /api/students | Adds a student from the JSON body | 201 |
| PUT | /api/students/:id | Updates an existing student | 200 |
| DELETE | /api/students/:id | Removes a student | 200 |

Example POST body: { "name": "Dan Lee", "course": "BSIT" }

Errors: 400 for a missing field or invalid JSON, 404 for an unknown id or route, 405 for an unsupported method.
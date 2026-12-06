# N6: Middleware and API Testing

Name: Danica A. Cabuay | Section: IV-BSIT B | ELEC 3 - Node.js

Run: node index.js (server at http://localhost:3000)

This is the N5 API extended with two middleware functions:

- logger prints the HTTP method, URL and date/time of every request in the terminal.
- jsonHeader sets Content-Type: application/json, so the route handlers no longer repeat it.

Both call next() so the request continues to the route handler.

Endpoints are the same as N5: GET /api/students, GET /api/students/:id, POST /api/students, PUT /api/students/:id, DELETE /api/students/:id.

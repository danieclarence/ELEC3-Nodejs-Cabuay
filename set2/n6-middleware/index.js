// Name: Danica A. Cabuay
// Section: IV-BSIT B
// Activity: N6
// Date: December 6, 2026

const http = require("http");

const PORT = 3000;

// Data is kept in an array, so no database is needed
let students = [
  { id: 1, name: "Danica Cabuay", course: "BSIT" },
  { id: 2, name: "Ricky Humilde", course: "BSCS" },
  { id: 3, name: "Carla Dela Cruz", course: "BSIT" },
];
let nextId = 4;

// Check the data from the request body; returns an error message or null
function validate(data, requireAll) {
  for (const field of ["name", "course"]) {
    if (data[field] === undefined) {
      if (requireAll) return `${field} is required`;
    } else if (typeof data[field] !== "string" || data[field].trim() === "") {
      return `${field} must be a non-empty text`;
    }
  }
  return null;
}

// Read the JSON body of a request
function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try {
        const data = body ? JSON.parse(body) : {};
        if (typeof data !== "object" || data === null || Array.isArray(data)) {
          reject(new Error("Body must be a JSON object"));
        } else {
          resolve(data);
        }
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
  });
}

// The Content-Type is already set by the jsonHeader middleware
function sendJson(res, statusCode, data) {
  res.statusCode = statusCode;
  res.end(JSON.stringify(data));
}

async function handleApi(req, res) {
  // "/api/students/2" becomes ["api", "students", "2"]
  const parts = req.url.split("?")[0].split("/").filter(Boolean);

  if (parts[0] !== "api" || parts[1] !== "students" || parts.length > 3) {
    return sendJson(res, 404, { message: "Route not found" });
  }

  const hasId = parts.length === 3;
  const id = Number(parts[2]);
  const index = hasId ? students.findIndex((s) => s.id === id) : -1;

  if (hasId && index === -1) {
    return sendJson(res, 404, { message: `Student ${parts[2]} not found` });
  }

  try {
    if (req.method === "GET" && !hasId) {
      return sendJson(res, 200, students);
    }
    if (req.method === "GET") {
      return sendJson(res, 200, students[index]);
    }
    if (req.method === "POST" && !hasId) {
      const data = await readBody(req);
      const error = validate(data, true);
      if (error) return sendJson(res, 400, { message: error });
      const student = { id: nextId++, name: data.name.trim(), course: data.course.trim() };
      students.push(student);
      return sendJson(res, 201, student);
    }
    if (req.method === "PUT" && hasId) {
      const data = await readBody(req);
      const error = validate(data, false);
      if (error) return sendJson(res, 400, { message: error });
      if (data.name) students[index].name = data.name.trim();
      if (data.course) students[index].course = data.course.trim();
      return sendJson(res, 200, students[index]);
    }
    if (req.method === "DELETE" && hasId) {
      const [removed] = students.splice(index, 1);
      return sendJson(res, 200, { message: "Student deleted", student: removed });
    }
    return sendJson(res, 405, { message: "Method not allowed" });
  } catch (error) {
    return sendJson(res, 400, { message: error.message });
  }
}

// Middleware 1: logs the method, URL and date/time of every request
function logger(req, res, next) {
  console.log(`${req.method} ${req.url} - ${new Date().toLocaleString()}`);
  next(); // continue to the next function
}

// Middleware 2: sets the JSON header for all API responses
function jsonHeader(req, res, next) {
  res.setHeader("Content-Type", "application/json");
  next();
}

// Runs the middleware in order, then the route handler
function runMiddleware(list, req, res, finalHandler) {
  let position = 0;
  function next() {
    const middleware = list[position++];
    if (middleware) {
      middleware(req, res, next);
    } else {
      finalHandler(req, res);
    }
  }
  next();
}

const server = http.createServer((req, res) => {
  runMiddleware([logger, jsonHeader], req, res, handleApi);
});

server.listen(PORT, () => {
  console.log(`API with middleware by Danica A. Cabuay is running at http://localhost:${PORT}/api/students`);
});

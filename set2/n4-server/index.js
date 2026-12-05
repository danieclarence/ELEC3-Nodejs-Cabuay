// Name: Danica A. Cabuay
// Section: IV-BSIT B
// Activity: N4
// Date: December 5, 2026

const http = require("http");

const PORT = 8000;

// Send a response with the status code and Content-Type header
function send(res, statusCode, contentType, body) {
  res.writeHead(statusCode, { "Content-Type": contentType });
  res.end(body);
}

const server = http.createServer((req, res) => {
  const url = req.url.split("?")[0]; // ignore anything after "?"

  if (url === "/") {
    send(res, 200, "text/html; charset=utf-8",
      "<h1>Welcome!</h1><p>Name: Danica A. Cabuay</p><p>Section: IV-BSIT B</p>");
  } else if (url === "/about") {
    send(res, 200, "text/html; charset=utf-8",
      "<h1>About Me</h1><p>I am a BSIT student in section IV-BSIT B. This server is my ELEC 3 Node.js activity.</p>");
  } else if (url === "/contact") {
    send(res, 200, "text/html; charset=utf-8",
      "<h1>Contact</h1><p>Name: Danica A. Cabuay</p><p>Email: nicacabuay@gmail.com</p>");
  } else {
    send(res, 404, "text/html; charset=utf-8", "<h1>404</h1><p>Page not found</p>");
  }
});

server.listen(PORT, () => {
  console.log(`Server by Danica A. Cabuay is running at http://localhost:${PORT}`);
});
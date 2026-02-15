const fs = require("fs");
const http = require("http");

const server = http.createServer((req, res) => {
  let pathName = req.url;

  if (pathName === "/" || pathName === "/overview") {
    res.writeHead(200, {
      "content-type": "text/html",
    });
    res.end("<h1>overview<h1>");
  } else {
    res.end("<h1>page not found</h1>");
  }
});

server.listen(8001, "127.0.0.1", () => {
  console.log("server listening on port 8001");
});

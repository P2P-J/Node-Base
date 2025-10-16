let http = require("http");

function onRequest(request, response) {
  response.writeHead(200, { "Content-Type": "tex/html" });
  response.write("Hello Node.js");
  response.end();
}



http.createServer(onRequest).listen(8888);

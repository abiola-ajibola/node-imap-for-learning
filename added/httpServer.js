const http = require("http");

const server = http.createServer(function (req, res) {
  console.log(`URL:: ${req.url}`);
  res.write("Hello!!");
});

server.listen(2000, "0.0.0.0", () => {
  console.log("Listening");
});

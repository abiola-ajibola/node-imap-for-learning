const net = require("net");
const connTimeout = 10_000;
const server = net.createServer(function (socket) {
  console.log({ socket });
  socket.once("data", (chunk) => {
    try {
      const raw = chunk.toString("binary");
      console.log({ raw });
      const requestLine = raw.split(/\r?\n/)[0] || "";
      const [, requestPath = ""] = requestLine.split(" ") || [];
      const hostHeader = raw.match(/^Host:\s*(.+)$/im);
      const host = hostHeader
        ? hostHeader[1].trim()
        : `${socket.remoteAddress}${socket.remotePort ? ":" + socket.remotePort : ""}`;
      const protocol = socket.encrypted ? "https" : "http";
      console.log(`${protocol}://${host}${requestPath}`);
    } catch (err) {
      console.log("Could not parse URL from socket data", err);
    } finally {
      socket.unshift(chunk);
    }
  });
  socket.on("data", (data) => {
    console.log(data);
    console.log(data.toString());
    socket.write("Heyooo!");
  });

  socket.setTimeout(connTimeout);
  socket.on("timeout", () => {
    console.log("Socket timedout");
    socket.end();
  });
});

server.listen(3005, "localhost", () => {
  console.log("Socket listener started");
});

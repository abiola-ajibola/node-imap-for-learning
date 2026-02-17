const tls = require("tls");
const { credentials } = require("./credentials");

const { HOST, USER, PASSWORD } = credentials;

const PORT = 993;

const socket = tls.connect({ host: HOST, port: PORT, servername: HOST }, () => {
  console.log(`server connected => ${HOST}:${PORT}`);
});
socket.setEncoding("utf8");

socket.once("secureConnect", () => {
  console.log("CONNECTED");
  socket.write("T CAPABILITY\r\n", (error) => {
    if (error) {
      console.error(error);
    }
  });
});

socket.on("data", (chunk) => {
  console.log({ d: chunk });
});

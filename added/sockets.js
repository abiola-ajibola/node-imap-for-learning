const Socket = require("net").Socket;

const socket = new Socket({
  onread: {
    buffer: Buffer.alloc(4 * (2 ^ 10), undefined, "binary"),
    callback: function (bytesWritten, buf) {
      console.log(`${bytesWritten} bytes written`);
      console.log(buf.toString());
    },
  },
});

socket.connect({ port: 3005, host: "localhost" });

socket.on("connect", () => {
  console.log("socket connected");
});

socket.on("data", (data) => {
  console.log("INCOMING");
  console.log(data.toString());
});

socket.write("Helloooo", (error) => {
  if (error) {
    console.error({ error });
  }
});

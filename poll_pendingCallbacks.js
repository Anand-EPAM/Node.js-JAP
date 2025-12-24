const net = require("net");

const socket = net.createConnection(80);

setImmediate(() => {
  console.log("check phase");
});

socket.on("error", () => {
  console.log("socket error");
});

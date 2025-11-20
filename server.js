const WebSocket = require("ws");
const PORT = 5000;
const wsServer = new WebSocket.Server({
  port: PORT,
});
const clients = new Map();
const clientnum = 0;

wsServer.on("connection", function (socket) {
  //feedback just to make sure it  s working lol
  console.log("A client just connected");
  
  /*
  clientnum+=1;
  wsServer.clients.forEach(function(client){
    client.send(String(clientnum));
  })
  */
  clients.set(socket, { type: null });

  //behavior for incoming socket
  socket.on("message", function (msg) {
    console.log("Received message from client: " + msg);
    let data;
    wsServer.clients.forEach(function (client) {
        client.send(msg);
    });
  });
});

console.log(new Date() + "Server is listening on port " + PORT);

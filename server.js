const WebSocket = require("ws");
const PORT = process.env.PORT || 10000;

const server = new WebSocket.Server({ port: PORT });
console.log("WebSocket server running on port", PORT);

let clientCount = 0;

server.on("connection", ws => {
  console.log("Client connected");

ws.on("message", msg => {
  let obj;

  // Try to parse raw JSON
  try {
    obj = JSON.parse(msg.toString());
  } catch (e) {
    console.log("Received non-JSON, ignoring:", msg.toString());
    return; // DO NOT disconnect or relay
  }

  // Assign client numbers for draw clients
  if (obj.type === "client_info" && obj.app === "draw") {
    clientCount++;
    ws.send(JSON.stringify({ type: "clientnum", number: clientCount }));
  }

  // Relay valid objects to all other clients
  server.clients.forEach(client => {
    if (client !== ws && client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(obj));
    }
  });
});


  ws.on("close", () => console.log("Client disconnected"));
});

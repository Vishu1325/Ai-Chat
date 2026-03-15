const http = require("http");
const socketIo = require("socket.io");

const { PORT } = require("./Config/env");
const { createApp } = require("./app");
const { registerChatHandlers } = require("./sockets/chat.socket");

function startServer() {
  const app = createApp();
  const server = http.createServer(app);
  const io = socketIo(server);

  registerChatHandlers(io);

  server.listen(PORT, () => console.log(`Server running on port ${PORT}`));

  return { app, server, io };
}

if (require.main === module) startServer();

module.exports = { startServer };

const express = require("express");
const fs = require("fs");
const path = require("path");

const routes = require("./Routes");

function createApp() {
  const app = express();

  app.use(express.json());

  // Serve React build if it exists (prod). In dev, Vite serves the frontend.
  const reactDist = path.join(__dirname, "..", "client", "dist");
  if (fs.existsSync(reactDist)) {
    app.use(express.static(reactDist));
  }

  app.use(routes);

  // Basic error handler so uncaught route errors don't crash the process.
  app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  });

  return app;
}

module.exports = { createApp };

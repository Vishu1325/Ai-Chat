const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();

function sendFrontend(req, res) {
  const reactIndex = path.join(__dirname, "..", "..", "client", "dist", "index.html");
  if (fs.existsSync(reactIndex)) return res.sendFile(reactIndex);

  // Fallback to the original single-file HTML if React isn't built yet.
  return res.sendFile(path.join(__dirname, "..", "frontend", "index.html"));
}

// SPA entry
router.get("/", sendFrontend);
router.get(/^\/(?!socket\.io\/).*/, sendFrontend);

module.exports = router;

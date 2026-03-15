const dotenv = require("dotenv");

dotenv.config();

function parsePort(value, fallback) {
  if (!value) return fallback;
  const port = Number(value);
  if (!Number.isInteger(port) || port <= 0) return fallback;
  return port;
}

const PORT = parsePort(process.env.PORT, 3000);
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const OPENAI_MODEL = process.env.OPENAI_MODEL || "gpt-5-nano";

module.exports = {
  PORT,
  OPENAI_API_KEY,
  OPENAI_MODEL,
};


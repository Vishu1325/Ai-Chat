const { PORT, OPENAI_API_KEY, OPENAI_MODEL } = require("./env");

module.exports = {
  PORT,
  OPENAI_API_KEY,
  OPENAI_MODEL,
  // Backwards-compatible alias (old code used the wrong name).
  OPEN_AI_KEY: OPENAI_API_KEY,
};

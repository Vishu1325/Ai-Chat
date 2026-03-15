const OpenAI = require("openai");

const { OPENAI_API_KEY, OPENAI_MODEL } = require("../Config/env");

let client;

function getClient() {
  if (client) return client;
  if (!OPENAI_API_KEY) {
    throw new Error("Missing OPENAI_API_KEY in environment");
  }
  client = new OpenAI({ apiKey: OPENAI_API_KEY });
  return client;
}

async function chatOpenAI(message) {
  const openai = getClient();
  return await openai.responses.create({
    model: OPENAI_MODEL,
    input: message,
    store: true,
  });
}

module.exports = { chatOpenAI };

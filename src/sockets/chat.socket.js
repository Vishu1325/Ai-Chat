const { chatOpenAI } = require("../services/openai.service");

function registerChatHandlers(io) {
  io.on("connection", (socket) => {
    console.log("A user connected:", socket.id);

    socket.on("disconnect", () =>
      console.log("User disconnected:", socket.id),
    );

    socket.on("sendmessage", async ({ text, id }) => {
      console.log("Message received:", text, "id:", id);

      try {
        const openAIResponse = await chatOpenAI(text);
        socket.emit("message", {
          text: "Reply From AI: " + openAIResponse.output_text,
          id,
        });
      } catch (error) {
        socket.emit("message", { text: "Error: Could not get AI response.", id });
      }
    });
  });
}

module.exports = { registerChatHandlers };


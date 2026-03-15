import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  status: "idle",
  connected: false,
  messages: [],
};

function nowIso() {
  return new Date().toISOString();
}

export const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    connectionChanged(state, action) {
      state.connected = Boolean(action.payload);
    },
    addMessage(state, action) {
      state.messages.push({
        id: action.payload.id,
        role: action.payload.role,
        text: action.payload.text,
        createdAt: action.payload.createdAt || nowIso(),
        status: action.payload.status || "done",
      });
    },
    upsertAssistantById(state, action) {
      const { id, text, status } = action.payload;
      const idx = state.messages.findIndex((m) => m.id === id && m.role === "assistant");
      if (idx === -1) {
        state.messages.push({
          id,
          role: "assistant",
          text: text || "",
          createdAt: nowIso(),
          status: status || "done",
        });
        return;
      }
      state.messages[idx].text = text ?? state.messages[idx].text;
      state.messages[idx].status = status ?? state.messages[idx].status;
    },
    clearChat(state) {
      state.messages = [];
    },
  },
});

export const { connectionChanged, addMessage, upsertAssistantById, clearChat } =
  chatSlice.actions;

export const chatReducer = chatSlice.reducer;


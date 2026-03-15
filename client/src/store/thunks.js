import { addMessage, connectionChanged, upsertAssistantById } from "./chatSlice";

function uid() {
  return `msg-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function initChat() {
  return async (dispatch, getState, { chatApi }) => {
    chatApi.connect({
      onConnect: () => dispatch(connectionChanged(true)),
      onDisconnect: () => dispatch(connectionChanged(false)),
    });
  };
}

export function sendMessage(text) {
  return async (dispatch, getState, { chatApi }) => {
    const id = uid();
    const trimmed = String(text || "").trim();
    if (!trimmed) return;

    dispatch(addMessage({ id: uid(), role: "user", text: trimmed }));
    dispatch(upsertAssistantById({ id, status: "loading", text: "" }));

    try {
      const reply = await chatApi.sendMessage({ text: trimmed, id });
      dispatch(upsertAssistantById({ id, status: "done", text: reply.text }));
    } catch (err) {
      dispatch(
        upsertAssistantById({
          id,
          status: "error",
          text: "Error: Could not get AI response.",
        }),
      );
    }
  };
}


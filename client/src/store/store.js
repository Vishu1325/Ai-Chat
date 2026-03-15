import { configureStore } from "@reduxjs/toolkit";

import { chatReducer } from "./chatSlice";
import { createChatApi } from "../transport/chatApi";

const serverUrl = import.meta.env.VITE_SERVER_URL || window.location.origin;
const chatApi = createChatApi({ serverUrl });

export const store = configureStore({
  reducer: {
    chat: chatReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: {
        extraArgument: { chatApi },
      },
      serializableCheck: false,
    }),
});


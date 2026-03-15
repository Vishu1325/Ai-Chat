import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { Trash2 } from "lucide-react";

import { clearChat } from "../store/chatSlice";
import { sendMessage } from "../store/thunks";
import { MessageList } from "./MessageList";
import { Composer } from "./Composer";

export function ChatPage({ connected }) {
  const dispatch = useDispatch();
  const messages = useSelector((s) => s.chat.messages);

  return (
    <div className="min-h-screen px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="rounded-3xl bg-white/60 backdrop-blur-xl shadow-glass border border-white/70 overflow-hidden"
        >
          <div className="px-6 py-5 sm:px-8 sm:py-6 bg-gradient-to-r from-ink-900 to-ink-800 text-white">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-lg sm:text-xl font-semibold">
                  Chat Bot [AI Integrated]
                </div>
                <div className="text-white/75 text-sm">
                  {connected ? "Connected" : "Reconnecting..."} {"\u2022"} Socket.IO
                </div>
              </div>
              <button
                type="button"
                onClick={() => dispatch(clearChat())}
                className="inline-flex items-center gap-2 rounded-2xl bg-white/10 hover:bg-white/15 active:bg-white/20 px-3 py-2 text-sm"
              >
                <Trash2 size={16} />
                Clear
              </button>
            </div>
          </div>

          <div className="p-4 sm:p-6">
            <MessageList messages={messages} />
          </div>

          <div className="border-t border-white/70 p-4 sm:p-6 bg-white/35">
            <Composer
              disabled={!connected}
              onSend={(text) => dispatch(sendMessage(text))}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

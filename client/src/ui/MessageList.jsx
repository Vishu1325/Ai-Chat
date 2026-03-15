import React from "react";
import { motion } from "framer-motion";
import { Bot, User } from "lucide-react";
import clsx from "clsx";

function Dots() {
  return (
    <div className="inline-flex items-center gap-1.5">
      <span className="h-2 w-2 rounded-full bg-aurora-sky/90 animate-bounce [animation-delay:-0.2s]" />
      <span className="h-2 w-2 rounded-full bg-aurora-violet/90 animate-bounce [animation-delay:-0.1s]" />
      <span className="h-2 w-2 rounded-full bg-aurora-mint/90 animate-bounce" />
    </div>
  );
}

export function MessageList({ messages }) {
  const bottomRef = React.useRef(null);

  React.useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  return (
    <div className="h-[60vh] sm:h-[62vh] overflow-y-auto pr-1">
      <div className="flex flex-col gap-3">
        {messages.length === 0 ? (
          <div className="rounded-2xl border border-white/70 bg-white/45 p-5 text-ink-800">
            <div className="text-base font-semibold">Start a conversation</div>
            <div className="mt-1 text-sm text-ink-700">
              Ask for help, get ideas, or just chat. Your messages stay in this
              tab.
            </div>
          </div>
        ) : null}

        {messages.map((m, idx) => {
          const isUser = m.role === "user";
          const bubble = clsx(
            "max-w-[85%] sm:max-w-[75%] rounded-3xl px-4 py-3 shadow-bubble border",
            isUser
              ? "ml-auto bg-gradient-to-br from-aurora-sky via-aurora-violet to-aurora-mint text-white border-white/20"
              : "mr-auto bg-white/70 text-ink-900 border-white/70",
          );

          return (
            <motion.div
              key={`${m.role}-${m.id}-${idx}`}
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.2 }}
              className={clsx("flex items-end gap-2", isUser ? "justify-end" : "justify-start")}
            >
              {!isUser ? (
                <div className="h-9 w-9 rounded-2xl bg-white/70 border border-white/70 grid place-items-center text-ink-800">
                  <Bot size={18} />
                </div>
              ) : null}

              <div className={bubble}>
                <div className="text-sm leading-relaxed whitespace-pre-wrap break-words">
                  {m.status === "loading" ? <Dots /> : m.text}
                </div>
                {m.status === "error" ? (
                  <div className={clsx("mt-2 text-xs", isUser ? "text-white/90" : "text-ink-700")}>
                    Try again in a moment.
                  </div>
                ) : null}
              </div>

              {isUser ? (
                <div className="h-9 w-9 rounded-2xl bg-white/70 border border-white/70 grid place-items-center text-ink-800">
                  <User size={18} />
                </div>
              ) : null}
            </motion.div>
          );
        })}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}

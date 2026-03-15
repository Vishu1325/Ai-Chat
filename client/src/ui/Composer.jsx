import React from "react";
import { Send } from "lucide-react";

export function Composer({ onSend, disabled }) {
  const [value, setValue] = React.useState("");

  function submit() {
    const v = value.trim();
    if (!v) return;
    onSend(v);
    setValue("");
  }

  return (
    <div className="flex items-center gap-3">
      <input
        value={value}
        disabled={disabled}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            submit();
          }
        }}
        placeholder={disabled ? "Connecting..." : "Type a message..."}
        className="flex-1 h-12 rounded-2xl border border-white/70 bg-white/70 px-4 text-sm outline-none focus:ring-4 focus:ring-aurora-sky/20"
      />
      <button
        type="button"
        disabled={disabled}
        onClick={submit}
        className="h-12 inline-flex items-center gap-2 rounded-2xl px-4 text-sm font-semibold text-white shadow-bubble disabled:opacity-60 disabled:cursor-not-allowed bg-gradient-to-br from-ink-900 to-ink-800 hover:brightness-110 active:brightness-95"
      >
        <Send size={16} />
        Send
      </button>
    </div>
  );
}


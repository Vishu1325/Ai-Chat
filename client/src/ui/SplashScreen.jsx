import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export function SplashScreen({ connected }) {
  return (
    <div className="min-h-screen px-6 py-10">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="rounded-3xl bg-white/55 backdrop-blur-xl shadow-glass border border-white/60 overflow-hidden"
        >
          <div className="p-8 sm:p-10">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-aurora-sky via-aurora-violet to-aurora-mint shadow-bubble grid place-items-center text-white">
                <Sparkles size={18} />
              </div>
              <div>
                <div className="text-ink-900 text-xl font-semibold">
                  Chat Bot AI
                </div>
                <div className="text-ink-700 text-sm">
                  Warming up the conversation engine
                </div>
              </div>
            </div>

            <div className="mt-10">
              <div className="h-2 w-full rounded-full bg-cloud-100 overflow-hidden">
                <motion.div
                  className="h-full w-1/2 bg-gradient-to-r from-aurora-sky via-aurora-violet to-aurora-mint"
                  initial={{ x: "-60%" }}
                  animate={{ x: "160%" }}
                  transition={{ duration: 1.0, ease: "easeInOut" }}
                />
              </div>
              <div className="mt-4 text-ink-700 text-sm">
                Status:{" "}
                <span className="font-semibold">
                  {connected ? "Connected" : "Connecting..."}
                </span>
              </div>
            </div>
          </div>

          <div className="h-1.5 bg-gradient-to-r from-aurora-peach via-aurora-sky to-aurora-mint animate-shimmer bg-[length:250%_250%]" />
        </motion.div>
      </div>
    </div>
  );
}


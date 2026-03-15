import { io } from "socket.io-client";

export function createChatApi({ serverUrl }) {
  let socket;
  const pending = new Map();

  function ensureSocket() {
    if (socket) return socket;

    socket = io(serverUrl, {
      transports: ["websocket", "polling"],
    });

    socket.on("message", (payload) => {
      if (!payload || !payload.id) return;
      const resolver = pending.get(payload.id);
      if (!resolver) return;
      pending.delete(payload.id);
      resolver.resolve(payload);
    });

    return socket;
  }

  return {
    connect({ onConnect, onDisconnect } = {}) {
      const s = ensureSocket();
      if (onConnect) s.on("connect", onConnect);
      if (onDisconnect) s.on("disconnect", onDisconnect);
      return s;
    },

    async sendMessage({ text, id }) {
      const s = ensureSocket();

      return await new Promise((resolve, reject) => {
        const t = setTimeout(() => {
          pending.delete(id);
          reject(new Error("Timed out waiting for server response"));
        }, 60_000);

        pending.set(id, {
          resolve: (payload) => {
            clearTimeout(t);
            resolve(payload);
          },
        });

        s.emit("sendmessage", { text, id });
      });
    },
  };
}


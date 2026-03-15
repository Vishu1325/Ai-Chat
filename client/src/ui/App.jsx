import React from "react";
import { useDispatch, useSelector } from "react-redux";

import { initChat } from "../store/thunks";
import { ChatPage } from "./ChatPage";
import { SplashScreen } from "./SplashScreen";

export function App() {
  const dispatch = useDispatch();
  const connected = useSelector((s) => s.chat.connected);
  const [booting, setBooting] = React.useState(true);

  React.useEffect(() => {
    dispatch(initChat());
  }, [dispatch]);

  React.useEffect(() => {
    const t = setTimeout(() => setBooting(false), 1000);
    return () => clearTimeout(t);
  }, []);

  if (booting) return <SplashScreen connected={connected} />;
  return <ChatPage connected={connected} />;
}


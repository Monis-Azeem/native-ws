import {
  useState,
  useRef,
  useEffect,
  createContext,
  useContext,
  type ReactNode,
} from "react";

type WebSocketContextType = {
  messages: Array<string>;
  connected: boolean;
  sendMessage: (message: string) => void;
};

const WebSocketContext = createContext<WebSocketContextType | null>(null);

export default function WebSocketProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [messages, setMessages] = useState<Array<string>>([]);
  const [connected, setConnected] = useState<boolean>(false);

  const connectionRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    const socket = new WebSocket("ws://localhost:3000");

    connectionRef.current = socket;

    socket.onopen = () => {
      console.log("Connected to websocket server");
      setConnected(true);
    };

    socket.onclose = (event) => {
      console.log("WebSocket closed");
      setConnected(false);
    };

    socket.onmessage = (event) => {
      console.log("Message received: ", event.data);
      setMessages((prev) => [...prev, event.data]);
    };

    //for cleanup when component unmounts
    return () => {
      socket.close();
    };
  }, []);

  const sendMessage = (message: string) => {
    const socket = connectionRef.current;

    if (socket && socket.readyState === WebSocket.OPEN) {
      socket.send(message);
      return;
    }

    console.log("Websocket connection is close, unable to send message");
  };

  const value = {
    messages,
    connected,
    sendMessage,
  };

  return (
    <WebSocketContext.Provider value={value}>
        {children}
    </WebSocketContext.Provider>
  );
}

export function useWebSocket() {
    const context = useContext(WebSocketContext)
    if(!context){
        throw new Error('useWebSocket must be used within WebsocketProvider')
    }
    return context
}

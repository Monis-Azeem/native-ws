import "./App.css";
import { useWebSocket } from "./context/WebsocketContext";
function App() {

  const {connected, sendMessage, messages} = useWebSocket()

  return (
    <>
    <p>Websocket Connection : {connected ? <p style={{color: 'green'}}>Connected</p>: <p style={{color: 'red'}}>Not connected</p>}</p>
      <button onClick={() => sendMessage("Message from Monis to server. A nice message")}>Send a Message</button>
      <div>{messages.map((item, index) => <p key={index}>{item}</p>)}</div>
    </>
  );
}

export default App;

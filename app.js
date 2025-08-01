import React, { useState, useEffect, useRef } from "react";

function App() {
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [chatLog, setChatLog] = useState([]);
  const ws = useRef(null);

  useEffect(() => {
    ws.current = new WebSocket("ws://localhost:8000/ws/chat");

    ws.current.onopen = () => {
      console.log("WebSocket connected");
    };

    ws.current.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setChatLog((prev) => [...prev, data]);
    };

    ws.current.onclose = () => {
      console.log("WebSocket disconnected");
    };

    return () => ws.current.close();
  }, []);

  const sendMessage = () => {
    if (!username) {
      alert("Please enter your username");
      return;
    }
    if (!message) return;

    ws.current.send(JSON.stringify({ username, message }));
    setMessage("");
  };

  return (
    <div style={{ padding: 20, maxWidth: 600, margin: "auto" }}>
      <h2>Simple Chat App</h2>
      <div style={{ marginBottom: 10 }}>
        <input
          placeholder="Enter your name"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ width: "100%", padding: 8, marginBottom: 10 }}
        />
        <input
          placeholder="Type a message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={{ width: "80%", padding: 8 }}
          onKeyDown={(e) => {
            if (e.key === "Enter") sendMessage();
          }}
        />
        <button onClick={sendMessage} style={{ padding: 8, marginLeft: 5 }}>
          Send
        </button>
      </div>
      <div
        style={{
          border: "1px solid #ccc",
          height: 300,
          overflowY: "scroll",
          padding: 10,
        }}
      >
        {chatLog.map((entry, idx) => (
          <div key={idx}>
            <b>{entry.username}:</b> {entry.message}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;

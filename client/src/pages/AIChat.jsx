import { useState, useRef, useEffect } from "react";
import axios from "axios";

export default function AIChat() {

  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef();

  // AUTO SCROLL
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMsg = { type: "user", text: message };

    setChat((prev) => [...prev, userMsg]);
    setMessage("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/chat", {
        message
      });

      const aiMsg = { type: "ai", text: res.data.reply };

      setChat((prev) => [...prev, aiMsg]);
    } catch (err) {
      setChat((prev) => [
        ...prev,
        { type: "ai", text: "⚠️ Error connecting to AI server" }
      ]);
    }

    setLoading(false);
  };

  const handleKey = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className="chatPage">

      <h2>AI Assistant</h2>

      {/* CHAT BOX */}
      <div className="chatBox">

        {chat.map((c, i) => (
          <div key={i} className={`msg ${c.type}`}>
            {c.text}
          </div>
        ))}

        {loading && <div className="msg ai">Typing...</div>}

        <div ref={bottomRef}></div>
      </div>

      {/* INPUT */}
      <div className="inputBox">
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Ask about rooms, food, booking..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>

      {/* CSS */}
      <style>{`
        .chatPage {
          display:flex;
          flex-direction:column;
          height:90vh;
          padding:20px;
        }

        h2 {
          text-align:center;
          margin-bottom:10px;
        }

        .chatBox {
          flex:1;
          overflow-y:auto;
          background:#f8fafc;
          padding:15px;
          border-radius:10px;
        }

        .msg {
          max-width:70%;
          padding:10px 15px;
          margin-bottom:10px;
          border-radius:15px;
          font-size:14px;
        }

        .user {
          background:#0f172a;
          color:white;
          margin-left:auto;
        }

        .ai {
          background:#e2e8f0;
          color:black;
        }

        .inputBox {
          display:flex;
          gap:10px;
          margin-top:10px;
        }

        input {
          flex:1;
          padding:12px;
          border-radius:25px;
          border:1px solid #ddd;
        }

        button {
          padding:12px 20px;
          background:#fbbf24;
          border:none;
          border-radius:25px;
          cursor:pointer;
        }

        button:hover {
          background:#0f172a;
          color:white;
        }

        @media(max-width:768px){
          .msg {
            max-width:90%;
          }
        }
      `}</style>

    </div>
  );
}
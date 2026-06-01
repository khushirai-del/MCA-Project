import { useState } from "react";
import axios from "axios";

export default function AIWidget() {
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");
  const [chat, setChat] = useState([]);

  const send = async () => {
    if (!msg) return;

    setChat([...chat, { type: "user", text: msg }]);

    try {
      const res = await axios.post("http://localhost:5000/chat", {
        message: msg
      });

      setChat(prev => [...prev, { type: "ai", text: res.data.reply }]);
    } catch {
      setChat(prev => [...prev, { type: "ai", text: "Server error" }]);
    }

    setMsg("");
  };

  return (
    <>
      <div className="chatBtn" onClick={() => setOpen(!open)}>💬</div>

      {open && (
        <div className="chatBox">
          <div className="messages">
            {chat.map((c,i)=>(
              <div key={i} className={c.type}>{c.text}</div>
            ))}
          </div>

          <div className="input">
            <input value={msg} onChange={e=>setMsg(e.target.value)} />
            <button onClick={send}>Send</button>
          </div>
        </div>
      )}

      <style>{`
        .chatBtn {
          position:fixed;
          bottom:20px;
          right:20px;
          z-index:9999;
          background:#fbbf24;
          padding:15px;
          border-radius:50%;
          cursor:pointer;
        }

        .chatBox {
          position:fixed;
          bottom:80px;
          right:20px;
          width:280px;
          height:350px;
          background:white;
          border-radius:10px;
          display:flex;
          flex-direction:column;
          z-index:9999;
        }

        .messages {
          flex:1;
          padding:10px;
          overflow:auto;
        }

        .input {
          display:flex;
        }

        input {
          flex:1;
          padding:10px;
          border:none;
        }

        button {
          background:#0f172a;
          color:white;
          border:none;
          padding:10px;
        }
      `}</style>
    </>
  );
}
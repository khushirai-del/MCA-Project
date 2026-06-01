import { useState } from "react";
import { Link } from "react-router-dom";

export default function Login() {

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = () => {
    if (!form.email || !form.password) {
      alert("Please fill all fields");
      return;
    }

    alert("Login successful (connect backend later)");
  };

  return (
    <div className="authPage">

      <div className="authBox">
        <h2>Login</h2>

        <input 
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <input 
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <button onClick={handleLogin}>
          Login
        </button>

        <p>
          Don't have an account? 
          <Link to="/register"> Register</Link>
        </p>
      </div>

      {/* CSS */}
      <style>{`
        .authPage {
          display:flex;
          justify-content:center;
          align-items:center;
          min-height:80vh;
          background:#f8fafc;
        }

        .authBox {
          background:white;
          padding:30px;
          border-radius:12px;
          width:100%;
          max-width:350px;
          box-shadow:0 5px 20px rgba(0,0,0,0.1);
          text-align:center;
        }

        input {
          width:100%;
          padding:12px;
          margin-bottom:10px;
          border-radius:8px;
          border:1px solid #ddd;
        }

        button {
          width:100%;
          padding:12px;
          background:#0f172a;
          color:white;
          border:none;
          border-radius:8px;
          cursor:pointer;
        }

        button:hover {
          background:#fbbf24;
          color:black;
        }

        p {
          margin-top:10px;
          font-size:14px;
        }

        a {
          color:#fbbf24;
          text-decoration:none;
        }
      `}</style>

    </div>
  );
}
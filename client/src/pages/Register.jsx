import { useState } from "react";
import { Link } from "react-router-dom";

export default function Register() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = () => {
    if (!form.name || !form.email || !form.password) {
      alert("Please fill all fields");
      return;
    }

    alert("Registered successfully (connect backend later)");
  };

  return (
    <div className="authPage">

      <div className="authBox">
        <h2>Register</h2>

        <input 
          name="name"
          placeholder="Full Name"
          onChange={handleChange}
        />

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

        <button onClick={handleRegister}>
          Register
        </button>

        <p>
          Already have an account? 
          <Link to="/login"> Login</Link>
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
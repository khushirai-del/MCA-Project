import { useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";

export default function Booking() {

  const location = useLocation();
  const selectedRoom = location.state?.room || "Deluxe Room";

  const [form, setForm] = useState({
    name: "",
    email: "",
    date: "",
    room: selectedRoom
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.date) {
      alert("Please fill all fields");
      return;
    }

    setSuccess(true);
  };

  return (
    <div className="bookingPage">

      <motion.div 
        className="formBox"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
      >

        <h2>Book Your Stay</h2>

        {success ? (
          <div className="success">
            <h3>🎉 Booking Confirmed!</h3>
            <p>We have received your request.</p>
          </div>
        ) : (
          <>
            <input 
              name="name"
              placeholder="Your Name"
              onChange={handleChange}
            />

            <input 
              name="email"
              placeholder="Email"
              onChange={handleChange}
            />

            <input 
              type="date"
              name="date"
              onChange={handleChange}
            />

            <select name="room" value={form.room} onChange={handleChange}>
              <option>Deluxe Room</option>
              <option>Luxury Suite</option>
              <option>Presidential Suite</option>
            </select>

            <button onClick={handleSubmit}>
              Confirm Booking
            </button>
          </>
        )}

      </motion.div>

      {/* CSS */}
      <style>{`
        .bookingPage {
          display:flex;
          justify-content:center;
          align-items:center;
          min-height:80vh;
          background:#f8fafc;
          padding:20px;
        }

        .formBox {
          background:white;
          padding:30px;
          border-radius:12px;
          width:100%;
          max-width:400px;
          box-shadow:0 5px 20px rgba(0,0,0,0.1);
          text-align:center;
        }

        h2 {
          margin-bottom:20px;
        }

        input, select {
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
          margin-top:10px;
        }

        button:hover {
          background:#fbbf24;
          color:black;
        }

        .success {
          color:green;
        }

        @media(max-width:768px){
          .formBox {
            padding:20px;
          }
        }
      `}</style>

    </div>
  );
}
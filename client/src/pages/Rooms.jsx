import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Rooms() {

  const navigate = useNavigate();
  const [active, setActive] = useState(null);

  const rooms = [
    {
      name: "Deluxe Room",
      price: 6000,
      img: "https://images.unsplash.com/photo-1566665797739-1674de7a421a"
    },
    {
      name: "Luxury Suite",
      price: 9000,
      img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
    },
    {
      name: "Presidential Suite",
      price: 15000,
      img: "https://images.unsplash.com/photo-1618773928121-c32242e63f39"
    }
  ];

  return (
    <div className="rooms">

      <h2>Luxury Rooms</h2>

      <div className="grid">

        {rooms.map((room, i) => (
          <motion.div
            key={i}
            className="card"
            whileHover={{ scale: 1.05 }}
            onClick={() => setActive(room.img)}
          >
            <motion.img 
              src={room.img}
              whileHover={{ scale: 1.1 }}
            />

            <div className="info">
              <h3>{room.name}</h3>
              <p>₹ {room.price} / night</p>

              <button onClick={(e)=>{
                e.stopPropagation();
                navigate("/booking", { state: { room: room.name } });
              }}>
                Book Now
              </button>
            </div>
          </motion.div>
        ))}

      </div>

      {/* IMAGE POPUP */}
      {active && (
        <div className="modal" onClick={() => setActive(null)}>
          <motion.img 
            src={active}
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
          />
        </div>
      )}

      {/* CSS */}
      <style>{`
        .rooms {
          padding:100px 20px 40px;
          text-align:center;
          width:100%;
        }

        h2 {
          margin-bottom:30px;
          color:#fbbf24;
        }

        .grid {
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(280px,1fr));
          gap:25px;
          width:100%;
        }

        .card {
          background:#0f172a;
          border-radius:15px;
          overflow:hidden;
          cursor:pointer;
          transition:0.3s;
        }

        .card img {
          width:100%;
          height:220px;
          object-fit:cover;
        }

        .info {
          padding:15px;
          color:white;
        }

        .info h3 {
          margin-bottom:5px;
        }

        button {
          margin-top:10px;
          padding:10px 20px;
          background:#fbbf24;
          border:none;
          border-radius:20px;
          cursor:pointer;
        }

        button:hover {
          transform:scale(1.05);
        }

        /* MODAL */
        .modal {
          position:fixed;
          top:0;
          left:0;
          width:100%;
          height:100%;
          background:rgba(0,0,0,0.8);
          display:flex;
          justify-content:center;
          align-items:center;
          z-index:1000;
        }

        .modal img {
          max-width:90%;
          max-height:80%;
          border-radius:15px;
        }

        @media(max-width:768px){
          .rooms {
            padding-top:80px;
          }
        }
      `}</style>

    </div>
  );
}
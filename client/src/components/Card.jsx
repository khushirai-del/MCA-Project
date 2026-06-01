import { motion } from "framer-motion";

export default function Card({ image, title, price, onClick }) {
  return (
    <motion.div 
      className="card"
      whileHover={{ scale: 1.05 }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <p>₹{price}</p>
      {onClick && <button onClick={onClick}>Add</button>}

      <style>{`
        .card {
          background:rgba(255,255,255,0.08);
          backdrop-filter:blur(10px);
          border-radius:15px;
          text-align:center;
          overflow:hidden;
        }

        .card img {
          width:100%;
          height:180px;
          object-fit:cover;
        }

        button {
          margin:10px;
          padding:10px 20px;
          border:none;
          background:#ffd369;
          cursor:pointer;
          border-radius:20px;
        }
      `}</style>
    </motion.div>
  );
}
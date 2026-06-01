import { useState } from "react";
import { motion } from "framer-motion";

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  const images = [
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
    "https://images.unsplash.com/photo-1544145945-f90425340c7e",
    "https://images.unsplash.com/photo-1528605248644-14dd04022da1",
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
    "https://images.unsplash.com/photo-1584132967334-10e028bd69f7"
  ];

  return (
    <div className="galleryPage">

      <h2>Our Gallery</h2>

      <div className="grid">
        {images.map((img, i) => (
          <motion.div 
            key={i}
            className="imgBox"
            whileHover={{ scale: 1.05 }}
            onClick={() => setSelected(img)}
          >
            <img src={img} alt="" />
            <div className="overlay">View</div>
          </motion.div>
        ))}
      </div>

      {/* MODAL */}
      {selected && (
        <div className="modal" onClick={() => setSelected(null)}>
          <img src={selected} />
        </div>
      )}

      {/* CSS */}
      <style>{`
        .galleryPage {
          padding:60px 40px;
          text-align:center;
        }

        h2 {
          margin-bottom:30px;
        }

        .grid {
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
          gap:20px;
        }

        .imgBox {
          position:relative;
          cursor:pointer;
          overflow:hidden;
          border-radius:10px;
        }

        .imgBox img {
          width:100%;
          height:200px;
          object-fit:cover;
          transition:0.4s;
        }

        .imgBox:hover img {
          transform:scale(1.1);
        }

        .overlay {
          position:absolute;
          top:0;
          left:0;
          width:100%;
          height:100%;
          background:rgba(0,0,0,0.5);
          color:white;
          display:flex;
          align-items:center;
          justify-content:center;
          opacity:0;
          transition:0.3s;
          font-size:18px;
        }

        .imgBox:hover .overlay {
          opacity:1;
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
          border-radius:10px;
        }

        @media(max-width:768px){
          .galleryPage {
            padding:40px 20px;
          }
        }
      `}</style>

    </div>
  );
}
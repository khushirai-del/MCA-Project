import { useState } from "react";
import { motion } from "framer-motion";

export default function Restaurant() {
  const [cart, setCart] = useState([]);

  const menu = [
    {
      name: "Butter Chicken",
      price: 550,
      img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398"
    },
    {
      name: "Paneer Tikka",
      price: 420,
      img: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8"
    },
    {
      name: "Veg Biryani",
      price: 380,
      img: "https://images.unsplash.com/photo-1589302168068-964664d93dc0"
    }
  ];

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="restaurant">

      {/* MENU */}
      <h2>Our Menu</h2>

      <div className="grid">
        {menu.map((item, i) => (
          <motion.div 
            key={i}
            className="card"
            whileHover={{ scale: 1.03 }}
          >
            <img src={item.img} />
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>

            <button onClick={() => addToCart(item)}>
              Add to Cart
            </button>
          </motion.div>
        ))}
      </div>

      {/* CART */}
      <div className="cart">
        <h3>Your Cart</h3>

        {cart.length === 0 ? (
          <p>No items added</p>
        ) : (
          <ul>
            {cart.map((item, i) => (
              <li key={i}>
                {item.name} - ₹{item.price}
              </li>
            ))}
          </ul>
        )}

        <h4>Total: ₹{total}</h4>
      </div>

      {/* CSS */}
      <style>{`
        .restaurant {
          padding:60px 40px;
        }

        h2 {
          text-align:center;
          margin-bottom:30px;
        }

        .grid {
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
          gap:20px;
        }

        .card {
          background:white;
          padding:15px;
          border-radius:10px;
          text-align:center;
          box-shadow:0 5px 15px rgba(0,0,0,0.1);
        }

        .card img {
          width:100%;
          height:180px;
          object-fit:cover;
          border-radius:10px;
        }

        .card h3 {
          margin:10px 0;
        }

        .card button {
          padding:10px 20px;
          background:#0f172a;
          color:white;
          border:none;
          border-radius:20px;
          cursor:pointer;
        }

        .card button:hover {
          background:#fbbf24;
          color:black;
        }

        /* CART */
        .cart {
          position:fixed;
          right:20px;
          top:100px;
          width:250px;
          background:#0f172a;
          color:white;
          padding:15px;
          border-radius:10px;
        }

        .cart ul {
          margin:10px 0;
        }

        .cart li {
          font-size:14px;
        }

        @media(max-width:768px){
          .restaurant {
            padding:40px 20px;
          }

          .cart {
            position:static;
            width:100%;
            margin-top:20px;
          }
        }
      `}</style>

    </div>
  );
}
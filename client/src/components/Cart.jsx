import { motion } from "framer-motion";

export default function Cart({ cart }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <motion.div 
      className="cart"
      initial={{ x: 200 }}
      animate={{ x: 0 }}
    >
      <h3>Your Cart</h3>

      {cart.length === 0 ? (
        <p>Empty</p>
      ) : (
        <ul>
          {cart.map((item, i) => (
            <li key={i}>{item.name} ₹{item.price}</li>
          ))}
        </ul>
      )}

      <p className="total">Total ₹{total}</p>

      <style>{`
        .cart {
          position:fixed;
          right:20px;
          top:100px;
          background:rgba(255,255,255,0.1);
          padding:15px;
          border-radius:10px;
          width:200px;
        }

        .total {
          color:#ffd369;
          margin-top:10px;
        }
      `}</style>
    </motion.div>
  );
}
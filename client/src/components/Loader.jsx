import { motion } from "framer-motion";

export default function Loader() {
  return (
    <div className="loaderContainer">
      <motion.div 
        className="loader"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1 }}
      />

      <style>{`
        .loaderContainer {
          height:100vh;
          display:flex;
          justify-content:center;
          align-items:center;
        }

        .loader {
          width:50px;
          height:50px;
          border:5px solid #ffd369;
          border-top:5px solid transparent;
          border-radius:50%;
        }
      `}</style>
    </div>
  );
}
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar">

      <h2 className="logo">Riyasat-E-Rana</h2>

      <nav>
        <Link to="/rooms">Rooms</Link>
        <Link to="/restaurant">Restaurant</Link>
        <Link to="/booking">Booking</Link>
        <Link to="/gallery">Gallery</Link>
        <Link to="/contact">Location</Link>
      </nav>

      <style>{`
        .navbar {
          display:flex;
          justify-content:space-between;
          align-items:center;
          padding:20px 60px;
          position:fixed;
          top:0;
          width:100%;
          z-index:1000;

          background:rgba(0,0,0,0.4);
          backdrop-filter:blur(12px);
        }

        .logo {
          color:#ffd369;
        }

        nav a {
          margin-left:20px;
          color:white;
          text-decoration:none;
          transition:0.3s;
        }

        nav a:hover {
          color:#ffd369;
        }

        @media(max-width:768px){
          .navbar {
            padding:15px 20px;
          }

          nav a {
            margin-left:10px;
            font-size:12px;
          }
        }
      `}</style>

    </header>
  );
}
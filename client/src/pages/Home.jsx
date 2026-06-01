import { useNavigate } from "react-router-dom";

export default function Home() {

  const nav = useNavigate();

  return (
    <section className="hero">

      <div className="heroBox">

        <h1>Riyasat-E-Rana</h1>

        <p>Banquet · Restaurant · Cafe · Premium Rooms</p>

        <button onClick={()=>nav("/rooms")}>
          Explore Rooms
        </button>

      </div>

      <style>{`
        .hero {
          height:100vh;
          display:flex;
          justify-content:center;
          align-items:center;

          background:url("https://images.unsplash.com/photo-1542314831-068cd1dbfeeb") center/cover;
          margin-top:80px;
        }

        .heroBox {
          text-align:center;

          background:rgba(255,255,255,0.1);
          backdrop-filter:blur(15px);

          padding:50px;
          border-radius:20px;
        }

        h1 {
          font-size:50px;
          color:#ffd369;
        }

        button {
          margin-top:20px;
          padding:12px 30px;
          border:none;
          background:#ffd369;
          cursor:pointer;
          border-radius:30px;
        }

        @media(max-width:768px){
          h1 {
            font-size:30px;
          }

          .heroBox {
            padding:30px;
          }
        }
      `}</style>

    </section>
  );
}
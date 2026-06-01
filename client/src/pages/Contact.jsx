import { useEffect, useState } from "react";

export default function Contact() {
  const [coords,setCoords]=useState(null);

  useEffect(()=>{
    navigator.geolocation.getCurrentPosition((pos)=>{
      setCoords({
        lat:pos.coords.latitude,
        lng:pos.coords.longitude
      });
    });
  },[]);

  return (
    <div className="contact">

      <h2>Contact Us</h2>

      <div className="form">
        <input placeholder="Name"/>
        <input placeholder="Email"/>
        <textarea placeholder="Message"/>
        <button className="btn">Send</button>
      </div>

      <div className="map">
        {coords && (
          <iframe
            src={`https://maps.google.com/maps?q=${coords.lat},${coords.lng}&z=15&output=embed`}
          />
        )}
      </div>

      <style>{`
        .contact {
          padding:40px 20px;
          text-align:center;
        }

        .form {
          max-width:400px;
          margin:auto;
          display:flex;
          flex-direction:column;
          gap:10px;
        }

        input,textarea {
          padding:12px;
          border-radius:8px;
          border:1px solid #ccc;
        }

        .map {
          margin-top:30px;
        }

        iframe {
          width:100%;
          height:300px;
          border-radius:10px;
        }
      `}</style>

    </div>
  );
}
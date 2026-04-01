import { useState } from "react";

import img1 from '../assets/imagenanexo1.jpeg';
import img2 from '../assets/imagenanexo2.jpeg';
import video1 from '../assets/videoanexo2.mp4';
import video2 from '../assets/videoanexo3.mp4';
import video3 from '../assets/videoanexo4.mp4';

function Gallery() {

  const [selected, setSelected] = useState(null);

  const items = [
    { type: "img", src: img1 },
    { type: "img", src: img2 },
    { type: "video", src: video1 },
    { type: "video", src: video2 },
    { type: "video", src: video3 },
  ];

  return (
    <section className="gallery-page">

      <h1>Galería</h1>
      <p className="gallery-sub">Trabajos reales de nuestros tratamientos</p>

      <div className="gallery-grid">

        {items.map((item, i) => (
          <div 
            className="gallery-card" 
            key={i}
            onClick={() => setSelected(item)}
          >
            {item.type === "img" ? (
              <img src={item.src} alt="img" />
            ) : (
              <video src={item.src} muted />
            )}
          </div>
        ))}

      </div>

      {/* LIGHTBOX */}
      {selected && (
        <div className="lightbox" onClick={() => setSelected(null)}>
          
          {selected.type === "img" ? (
            <img src={selected.src} alt="big" />
          ) : (
            <video src={selected.src} controls autoPlay />
          )}

        </div>
      )}

    </section>
  );
}

export default Gallery;
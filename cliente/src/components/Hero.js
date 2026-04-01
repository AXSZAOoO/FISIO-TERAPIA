import { useEffect, useState } from 'react';
import logo from '../assets/logo.png';
import fondo from '../assets/fondo.jpg'; // (si existe)
import flyer1 from '../assets/flyer1.jpeg';
import flyer2 from '../assets/flyer2.jpeg';
import flyer3 from '../assets/flyer3.jpeg';

function Hero() {
  const images = [flyer1, flyer2, flyer3];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const mensaje = `Hola 👋, quiero agendar una cita en GM Piocenter.

👤 Nombre:
📞 Teléfono:
📅 Fecha:
⏰ Hora:
📝 Descripción:
`;

  const url = `https://wa.me/593979483849?text=${encodeURIComponent(mensaje)}`;

  return (
    <section className="hero" style={{ backgroundImage: `url(${fondo})` }}>
      <div className="hero-text">
        <h1>GM Piocenter Fisioterapia</h1>
        <p>Rehabilitación profesional con atención personalizada</p>

        <a href={url} target="_blank" rel="noreferrer">
          <button className="btn">Agendar Cita</button>
        </a>
      </div>

      <div className="carousel">
        <img src={images[index]} alt="flyer" />
      </div>
    </section>
  );
}

export default Hero;
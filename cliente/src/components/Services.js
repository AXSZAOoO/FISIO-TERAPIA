import { Link } from "react-router-dom";
import { FaBrain, FaDumbbell, FaRunning, FaHeartbeat, FaBolt, FaMagnet } from "react-icons/fa";

function Services() {
  return (
    <section className="services" id="servicios">
      <h2>Nuestros Servicios</h2>

      <div className="cards">

        <Link to="/servicio/neural" className="card">
          <FaBrain /><h3>Terapia Neural</h3>
        </Link>

        <Link to="/servicio/muscular" className="card">
          <FaDumbbell /><h3>Descargas musculares</h3>
        </Link>

        <Link to="/servicio/deportiva" className="card">
          <FaRunning /><h3>Lesiones deportivas</h3>
        </Link>

        <Link to="/servicio/suero" className="card">
          <FaHeartbeat /><h3>Sueroterapia</h3>
        </Link>

        <Link to="/servicio/electro" className="card">
          <FaBolt /><h3>Electropunción</h3>
        </Link>

        <Link to="/servicio/magneto" className="card">
          <FaMagnet /><h3>Magnetoterapia</h3>
        </Link>

      </div>
    </section>
  );
}

export default Services;
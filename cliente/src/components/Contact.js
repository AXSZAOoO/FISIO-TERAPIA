import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

function Contact() {
  return (
    <section className="contacto" id="contacto">
      <h2>Contáctanos</h2>

      <div className="contacto-container">

        <a href="tel:0979483849" className="contacto-card">
          <div className="contacto-icon">
            <FaPhone />
          </div>
          <div className="contacto-text">
            <h3>Teléfono</h3>
            <p>0979483849</p>
          </div>
        </a>

        <a href="mailto:gmpiocenter@gmail.com" className="contacto-card">
          <div className="contacto-icon">
            <FaEnvelope />
          </div>
          <div className="contacto-text">
            <h3>Correo</h3>
            <p>gmpiocenter@gmail.com</p>
          </div>
        </a>

        <div className="contacto-card">
          <div className="contacto-icon">
            <FaMapMarkerAlt />
          </div>
          <div className="contacto-text">
            <h3>Dirección</h3>
            <p>Gualo - Quito</p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Contact;
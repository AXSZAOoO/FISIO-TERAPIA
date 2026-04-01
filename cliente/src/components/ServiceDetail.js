import { useParams, NavLink } from "react-router-dom";

function ServiceDetail() {
  const { id } = useParams();

  const servicios = {
    neural: {
      titulo: "Terapia Neural",
      descripcion:
        "La terapia neural es un tratamiento que ayuda a aliviar el dolor y mejorar el funcionamiento del cuerpo mediante la aplicación de pequeñas inyecciones en puntos específicos.",
      beneficios: [
        "Alivia dolores crónicos",
        "Mejora el sistema nervioso",
        "Reduce inflamación",
        "Recuperación más rápida"
      ]
    },

    muscular: {
      titulo: "Descargas musculares",
      descripcion:
        "Este tratamiento ayuda a relajar los músculos tensos o cargados, eliminando contracturas causadas por estrés, malas posturas o ejercicio intenso.",
      beneficios: [
        "Reduce el dolor muscular",
        "Mejora la circulación",
        "Relaja el cuerpo",
        "Previene lesiones"
      ]
    },

    deportiva: {
      titulo: "Lesiones deportivas",
      descripcion:
        "Tratamos lesiones causadas por actividad física como esguinces, desgarros o sobrecargas, ayudando a una recuperación rápida y segura.",
      beneficios: [
        "Recuperación rápida",
        "Evita recaídas",
        "Mejora el rendimiento",
        "Fortalece músculos"
      ]
    },

    suero: {
      titulo: "Sueroterapia",
      descripcion:
        "Aplicación de vitaminas y minerales por vía intravenosa para mejorar la salud, energía y fortalecer el sistema inmunológico.",
      beneficios: [
        "Aumenta energía",
        "Refuerza defensas",
        "Mejora hidratación",
        "Recuperación física"
      ]
    },

    electro: {
      titulo: "Electropunción",
      descripcion:
        "Tratamiento que combina agujas con estímulos eléctricos para aliviar el dolor y activar los músculos.",
      beneficios: [
        "Reduce dolor",
        "Activa músculos",
        "Mejora circulación",
        "Relajación profunda"
      ]
    },

    magneto: {
      titulo: "Magnetoterapia",
      descripcion:
        "Uso de campos magnéticos para mejorar la circulación, reducir el dolor y acelerar la recuperación.",
      beneficios: [
        "Disminuye inflamación",
        "Alivia dolor",
        "Mejora circulación",
        "Recuperación ósea"
      ]
    }
  };

  const servicio = servicios[id];

  if (!servicio) return <h2>Servicio no encontrado</h2>;

  const mensaje = `Hola 👋, quiero agendar una cita para ${servicio.titulo}`;
  const url = `https://wa.me/593979483849?text=${encodeURIComponent(mensaje)}`;

  return (
    <section className="service-detail">

      {/* 🔥 NAV ENTRE SERVICIOS */}
      <div className="service-nav">
        <NavLink to="/servicio/neural">Neural</NavLink>
        <NavLink to="/servicio/muscular">Muscular</NavLink>
        <NavLink to="/servicio/deportiva">Deportiva</NavLink>
        <NavLink to="/servicio/suero">Suero</NavLink>
        <NavLink to="/servicio/electro">Electro</NavLink>
        <NavLink to="/servicio/magneto">Magneto</NavLink>
      </div>

      {/* CONTENIDO */}
      <div className="service-box">

        <h1>{servicio.titulo}</h1>

        <p className="desc">{servicio.descripcion}</p>

        <h3>Beneficios:</h3>

        <ul>
          {servicio.beneficios.map((b, i) => (
            <li key={i}>✔ {b}</li>
          ))}
        </ul>

        <a href={url} target="_blank" rel="noreferrer">
          <button className="btn">Agendar Cita</button>
        </a>

      </div>

    </section>
  );
}

export default ServiceDetail;
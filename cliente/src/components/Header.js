import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import logo from '../assets/logo.png';

function Header() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  const goToSection = (id) => {
    navigate("/");
    setTimeout(() => {
      const section = document.getElementById(id);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80); // 🔥 punto de cambio
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={scrolled ? "header scrolled" : "header"}>
      <img src={logo} className="logo" alt="logo" />

      <nav>
        <Link to="/">Inicio</Link>
        <button onClick={() => goToSection("servicios")}>Servicios</button>
        <Link to="/galeria">Galería</Link>
        <button onClick={() => goToSection("ubicacion")}>Ubicación</button>
        <button onClick={() => goToSection("contacto")}>Contacto</button>
      </nav>
    </header>
  );
}

export default Header;
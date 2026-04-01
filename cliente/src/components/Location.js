function Location() {
  return (
    <section className="ubicacion" id="ubicacion">
      
      <div className="ubicacion-box">
        
        <h2>Ubicación</h2>

        <p>📍 Calle García Moreno y 24 de Mayo, Gualo - Quito</p>

        <div className="mapa">
          <iframe
            src="https://www.google.com/maps?q=Gualo+Quito&output=embed"
            width="100%"
            height="400"
            style={{ border: 0 }}
            loading="lazy"
            title="ubicacion"
          ></iframe>
        </div>

        <a href="https://maps.app.goo.gl/UMxqtLQyhzZJxqyA7" target="_blank" rel="noreferrer">
          <button className="btn">Cómo llegar</button>
        </a>

      </div>

    </section>
  );
}

export default Location;
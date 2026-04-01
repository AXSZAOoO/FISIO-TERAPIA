import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import ServiceDetail from './components/ServiceDetail';
import Gallery from './components/Gallery';
import Location from './components/Location';
import Contact from './components/Contact';
import Social from './components/Social';

function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Location />
      <Contact />
    </>
  );
}

function App() {
  return (
    <Router>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/servicio/:id" element={<ServiceDetail />} />
        <Route path="/galeria" element={<Gallery />} /> {/* 🔥 NUEVO */}
      </Routes>

      <Social />
      <footer>© 2026 GM Piocenter Fisioterapia</footer>
    </Router>
  );
}

export default App;
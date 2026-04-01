import { FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";

function Social() {
  return (
    <div className="social-bar">

      <a 
        href="https://www.facebook.com/share/1bCj7Q6yzs/?mibextid=wwXIfr"
        target="_blank"
        rel="noreferrer"
      >
        <FaFacebookF />
      </a>

      <a 
        href="https://www.instagram.com/gmpiocenter_fisioterapia"
        target="_blank"
        rel="noreferrer"
      >
        <FaInstagram />
      </a>

      <a 
        href="https://www.tiktok.com/@gmpiocenter_fisioterapia"
        target="_blank"
        rel="noreferrer"
      >
        <FaTiktok />
      </a>

      <a 
        href="https://wa.me/593979483849"
        target="_blank"
        rel="noreferrer"
      >
        <FaWhatsapp />
      </a>

    </div>
  );
}

export default Social;
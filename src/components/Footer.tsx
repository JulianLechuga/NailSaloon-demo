import { MapPin, Phone, Mail } from 'lucide-react';
import './Footer.css';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h3 className="footer-logo">Aura <span>Nails & Spa</span></h3>
            <p className="footer-desc">
              Tu destino de belleza para un cuidado de uñas excepcional en un ambiente relajante y elegante.
            </p>
            <div className="social-links">
              <a href="#" aria-label="Instagram" style={{fontWeight: 'bold', fontSize: '0.9rem', textDecoration: 'none'}}>IG</a>
              <a href="#" aria-label="Facebook" style={{fontWeight: 'bold', fontSize: '0.9rem', textDecoration: 'none'}}>FB</a>
            </div>
          </div>
          
          <div className="footer-col">
            <h4 className="footer-title">Enlaces Rápidos</h4>
            <ul className="footer-links">
              <li><Link to="/">Inicio</Link></li>
              <li><Link to="/servicios">Servicios</Link></li>
              <li><Link to="/galeria">Galería</Link></li>
              <li><Link to="/citas">Reservar Cita</Link></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h4 className="footer-title">Contacto</h4>
            <ul className="contact-info">
              <li><MapPin size={18} /> Calle Principal 123, Madrid</li>
              <li><Phone size={18} /> +34 912 345 678</li>
              <li><Mail size={18} /> info@auranails.es</li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h4 className="footer-title">Horario</h4>
            <ul className="hours-list">
              <li><span>Lunes - Viernes:</span> 10:00 - 20:00</li>
              <li><span>Sábado:</span> 10:00 - 15:00</li>
              <li><span>Domingo:</span> Cerrado</li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Aura Nails & Spa. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

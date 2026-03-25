import { MapPin, Phone, Mail, AtSign, Map } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-page animate-fade-in">
      <div className="contact-header">
        <div className="container">
          <h1>Contacto</h1>
          <p>Estamos aquí para responder tus preguntas y hacerte lucir espectacular.</p>
        </div>
      </div>

      <div className="container section">
        <div className="contact-grid">
          
          {/* Contact Info */}
          <div className="contact-details">
            <h2>Ponte en contacto</h2>
            <p className="contact-intro">
              Visítanos en nuestro salón o escríbenos. Nuestro equipo de atención al cliente estará encantado de ayudarte.
            </p>
            
            <div className="contact-cards">
              <div className="contact-card">
                <div className="contact-icon">
                  <MapPin size={24} />
                </div>
                <h3>Visítanos</h3>
                <p>Calle Principal 123<br/>28001 Madrid, España</p>
              </div>

              <div className="contact-card">
                <div className="contact-icon">
                  <Phone size={24} />
                </div>
                <h3>Llámanos</h3>
                <p>+34 912 345 678<br/>+34 600 123 456</p>
              </div>

              <div className="contact-card">
                <div className="contact-icon">
                  <Mail size={24} />
                </div>
                <h3>Escríbenos</h3>
                <p>info@auranails.es<br/>reservas@auranails.es</p>
              </div>
            </div>

            <div className="social-follow">
              <h3>Síguenos</h3>
              <div className="social-links-large">
                <a href="#" className="social-link" aria-label="Instagram">
                  <AtSign size={28} />
                  <span>@AuraNailsSpa</span>
                </a>
              </div>
            </div>
          </div>

          {/* Map / Image Placeholder */}
          <div className="contact-visual">
            <div className="map-placeholder">
              <div className="map-overlay">
                <Map size={48} color="var(--primary)" />
                <h3>Ubicación del Salón</h3>
                <p>Vista de Google Maps iría aquí</p>
                <button className="btn btn-outline" style={{ marginTop: '1rem', backgroundColor: 'var(--white)' }}>
                  Ver en Google Maps
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;

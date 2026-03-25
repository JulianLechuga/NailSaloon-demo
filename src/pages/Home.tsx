import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home animate-fade-in">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <h1>Eleva tu Belleza</h1>
          <p>Descubre el arte en tus manos. Manicura, pedicura y diseños exclusivos en un ambiente de total relajación.</p>
          <div className="hero-btns">
            <Link to="/citas" className="btn">Reserva tu Cita</Link>
            <Link to="/servicios" className="btn btn-outline" style={{ borderColor: 'white', color: 'white' }}>Nuestros Servicios</Link>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="section bg-light">
        <div className="container text-center">
          <h2>Servicios Exclusivos</h2>
          <p className="subtitle">Mímate con nuestros tratamientos especializados</p>
          
          <div className="services-grid">
            <div className="service-card">
              <div className="service-img placeholder-img">Manicura</div>
              <h3>Manicura Spa</h3>
              <p>Un cuidado completo para tus manos, dejándolas suaves y elegantes.</p>
            </div>
            <div className="service-card">
              <div className="service-img placeholder-img">Pedicura</div>
              <h3>Pedicura Relax</h3>
              <p>Descanso y belleza para tus pies con exfoliación y masaje.</p>
            </div>
            <div className="service-card">
              <div className="service-img placeholder-img">Nail Art</div>
              <h3>Diseño Acrílico</h3>
              <p>Extensiones profesionales y diseños personalizados únicos.</p>
            </div>
          </div>
          
          <Link to="/servicios" className="btn btn-outline" style={{ marginTop: '2rem' }}>
            Ver todos los servicios <ArrowRight size={18} style={{ display: 'inline', verticalAlign: 'middle', marginLeft: '5px' }}/>
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container">
          <h2 className="text-center">Lo Que Dicen Nuestras Clientas</h2>
          <div className="testimonials-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
            {[1, 2, 3].map((i) => (
              <div key={i} className="testimonial-card" style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                <div style={{ display: 'flex', color: '#FFD700', marginBottom: '1rem' }}>
                  {[1,2,3,4,5].map(s => <Star key={s} size={16} fill="#FFD700" />)}
                </div>
                <p style={{ fontStyle: 'italic', marginBottom: '1rem' }}>"El mejor salón de la ciudad. La atención es impecable y los diseños son súper duraderos y hermosos."</p>
                <div style={{ fontWeight: '600' }}>- Clienta Satisfecha {i}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

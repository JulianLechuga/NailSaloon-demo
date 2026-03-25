import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './Services.css';

const Services = () => {
  const categories = [
    {
      title: "Manicura",
      description: "Cuidado profesional para tus manos y uñas naturales.",
      items: [
        { name: "Manicura Express", price: "15€", desc: "Limar, dar forma, retirar cutículas y esmaltado normal." },
        { name: "Manicura Semi-permanente", price: "25€", desc: "El acabado perfecto que dura hasta 3 semanas impecable." },
        { name: "Manicura Spa Relax", price: "35€", desc: "Exfoliación, mascarilla, masaje relajante y esmaltado." }
      ]
    },
    {
      title: "Pedicura",
      description: "Pies suaves, descansados y con un acabado perfecto.",
      items: [
        { name: "Pedicura Básica", price: "22€", desc: "Arreglo de uñas, durezas leves y esmaltado." },
        { name: "Pedicura Spa Completa", price: "40€", desc: "Baño de sales, eliminación de durezas, exfoliación, masaje y esmaltado." },
        { name: "Pedicura Semi-permanente", price: "32€", desc: "Pedicura básica con esmaltado de larga duración." }
      ]
    },
    {
      title: "Uñas Acrílicas & Gel",
      description: "Añade longitud y fuerza a tus uñas con acabados espectaculares.",
      items: [
        { name: "Puesta Nueva (Gel/Acrílico)", price: "45€", desc: "Construcción completa con molde o tip y color liso." },
        { name: "Relleno", price: "35€", desc: "Mantenimiento a las 3-4 semanas." },
        { name: "Retirada", price: "15€", desc: "Retirada segura de producto y tratamiento endurecedor." }
      ]
    },
    {
      title: "Nail Art & Extras",
      description: "Diseños únicos para hacer que tus uñas destaquen.",
      items: [
        { name: "Diseño Sencillo (por uña)", price: "2€", desc: "Líneas, puntos, pan de oro, francesa." },
        { name: "Diseño Elaborado (por uña)", price: "4€", desc: "Dibujos a mano alzada, pedrería, efecto mármol." },
        { name: "Tratamiento IBX", price: "10€", desc: "Fortalecedor interno para uñas dañadas o débiles." }
      ]
    }
  ];

  return (
    <div className="services-page animate-fade-in">
      <div className="services-header">
        <div className="container">
          <h1>Nuestros Servicios</h1>
          <p>Tratamientos de alta calidad diseñados para realzar tu belleza natural.</p>
        </div>
      </div>

      <div className="container section">
        <div className="menu-grid">
          {categories.map((category, index) => (
            <div key={index} className="menu-category">
              <h2 className="category-title">{category.title}</h2>
              <p className="category-desc">{category.description}</p>
              
              <ul className="service-list">
                {category.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="service-item">
                    <div className="service-item-header">
                      <h3 className="service-name">{item.name}</h3>
                      <div className="service-dots"></div>
                      <span className="service-price">{item.price}</span>
                    </div>
                    <p className="service-item-desc">{item.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="booking-cta">
          <h2>¿Lista para consentirte?</h2>
          <p>Reserva tu cita hoy y déjanos cuidar de ti en un ambiente de total relajación.</p>
          <Link to="/citas" className="btn btn-large">
            Reservar Cita Ahora <ArrowRight size={18} style={{ display: 'inline', verticalAlign: 'middle', marginLeft: '5px' }} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Services;

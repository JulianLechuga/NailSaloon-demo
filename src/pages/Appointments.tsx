import { useState } from 'react';
import { Calendar, Clock, User, Phone, CheckCircle } from 'lucide-react';
import './Appointments.css';

const Appointments = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="appointments-page animate-fade-in section container text-center" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
        <CheckCircle size={80} color="var(--primary)" style={{ marginBottom: '2rem' }} />
        <h1>¡Solicitud Enviada!</h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-light)', maxWidth: '500px', margin: '1rem auto 2rem' }}>
          Hemos recibido tu solicitud de cita. Nos pondremos en contacto contigo lo antes posible para confirmar la disponibilidad.
        </p>
        <button onClick={() => setIsSubmitted(false)} className="btn btn-outline">Reservar otra cita</button>
      </div>
    );
  }

  return (
    <div className="appointments-page animate-fade-in section container">
      <div className="appointments-header">
        <h1>Reserva tu Experiencia</h1>
        <p>Selecciona el servicio y el horario que mejor se adapte a tu día. Te esperamos para consentirte.</p>
      </div>

      <div className="booking-container">
        <div className="booking-info">
          <h2>Información Importante</h2>
          <ul className="info-list">
            <li>
              <Calendar className="info-icon" />
              <div>
                <strong>Reservas Anticipadas</strong>
                <p>Te recomendamos reservar con antelación para asegurar tu horario preferido.</p>
              </div>
            </li>
            <li>
              <Clock className="info-icon" />
              <div>
                <strong>Puntualidad</strong>
                <p>Agradecemos llegar 5 minutos antes para disfrutar de tu experiencia sin prisas.</p>
              </div>
            </li>
            <li>
              <User className="info-icon" />
              <div>
                <strong>Cancelaciones</strong>
                <p>Por favor, avísanos con al menos 24 horas de antelación si necesitas reprogramar.</p>
              </div>
            </li>
          </ul>
        </div>

        <form className="booking-form" onSubmit={handleSubmit}>
          <h2>Formulario de Reserva</h2>
          
          <div className="form-group">
            <label>Nombre Completo</label>
            <div className="input-with-icon">
              <User size={18} className="input-icon" />
              <input type="text" placeholder="Ej. Ana García" required />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Teléfono</label>
              <div className="input-with-icon">
                <Phone size={18} className="input-icon" />
                <input type="tel" placeholder="Tu número de teléfono" required />
              </div>
            </div>
            
            <div className="form-group">
              <label>Servicio Deseado</label>
              <select required>
                <option value="">Selecciona un servicio</option>
                <option value="mani_normal">Manicura Normal / Express</option>
                <option value="mani_semi">Manicura Semi-permanente</option>
                <option value="mani_spa">Manicura Spa Relax</option>
                <option value="pedi_basica">Pedicura Básica</option>
                <option value="pedi_spa">Pedicura Spa Completa</option>
                <option value="acrylico">Uñas Acrílicas / Gel (Puesta Nueva)</option>
                <option value="relleno">Relleno Acrílico / Gel</option>
                <option value="otro">Otro (Específica en notas)</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Fecha Preferida</label>
              <input type="date" required />
            </div>
            
            <div className="form-group">
              <label>Hora Preferida</label>
              <select required>
                <option value="">Elige un turno</option>
                <option value="morning">Mañana (10:00 - 14:00)</option>
                <option value="afternoon">Tarde (16:00 - 20:00)</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Notas Adicionales (Opcional)</label>
            <textarea placeholder="Cuéntanos si quieres algún diseño específico, si necesitas retirar material anterior, etc." rows={4}></textarea>
          </div>

          <button type="submit" className="btn btn-submit">Solicitar Cita</button>
        </form>
      </div>
    </div>
  );
};

export default Appointments;

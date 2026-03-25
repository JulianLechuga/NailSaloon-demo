import './Gallery.css';

const Gallery = () => {
  const photos = [
    {
      url: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Manicura roja clásica",
      category: "Esmaltado"
    },
    {
      url: "https://images.unsplash.com/photo-1519014816548-bf5fe059e98b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Diseño elegante floral",
      category: "Nail Art"
    },
    {
      url: "https://images.unsplash.com/photo-1604654894610-df63bc536371?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Manicura francesa moderna",
      category: "Francesa"
    },
    {
      url: "https://images.unsplash.com/photo-1595868615024-e53bdf90bcfc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Tonos pastel y dorados",
      category: "Acrílicas"
    },
    {
      url: "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Uñas en tonos nude",
      category: "Minimalista"
    },
    {
      url: "https://images.unsplash.com/photo-1516975080661-4122cc7b189a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Diseño veraniego",
      category: "Nail Art"
    }
  ];

  return (
    <div className="gallery-page animate-fade-in section container">
      <div className="gallery-header">
        <h1>Galería de Trabajos</h1>
        <p>Un vistazo a algunas de nuestras creaciones más recientes. Encuentra inspiración para tu próxima visita.</p>
      </div>

      <div className="gallery-grid">
        {photos.map((photo, index) => (
          <div key={index} className="gallery-item">
            <img src={photo.url} alt={photo.alt} loading="lazy" />
            <div className="gallery-overlay">
              <span className="gallery-category">{photo.category}</span>
            </div>
          </div>
        ))}
      </div>
      
      <div className="gallery-footer text-center" style={{ marginTop: '4rem' }}>
        <p>Síguenos en <a href="#" style={{ color: 'var(--primary)', fontWeight: 'bold' }}>Instagram</a> para ver más diseños diarios.</p>
      </div>
    </div>
  );
};

export default Gallery;

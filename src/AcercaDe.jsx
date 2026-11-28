import { Link } from 'react-router-dom';

if (!document.getElementById('tutly-acercas-styles')) {
  const s = document.createElement('style');
  s.id = 'tutly-acercas-styles';
  s.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #0a0a0a; font-family: 'Inter', system-ui, sans-serif; }
    .a-card { background: #1a1a1a; border: 1px solid #333; border-radius: 12px; padding: 28px; }
    .a-back:hover { border-color: #2F5BEA !important; color: #e5e5e5 !important; }
    .a-back { transition: border-color .18s ease, color .18s ease; }
    @media (max-width: 480px) {
      .a-container { padding: 40px 16px !important; }
    }
  `;
  document.head.appendChild(s);
}

export default function AcercaDe() {
  return (
    <div className="a-container" style={{
      background: '#0a0a0a', color: '#e5e5e5', minHeight: '100vh',
      fontFamily: "'Inter', system-ui, sans-serif",
      padding: 'clamp(40px, 7vw, 80px) clamp(16px, 5vw, 40px)',
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>

        {/* Back */}
        <Link to="/" className="a-back" style={{
          display: 'inline-flex', alignItems: 'center', gap: '7px',
          padding: '8px 18px', marginBottom: '48px',
          border: '1px solid #333', borderRadius: '8px',
          color: '#a3a3a3', textDecoration: 'none',
          fontSize: '.84rem', fontWeight: 500,
        }}>
          <span>‹</span> Volver al inicio
        </Link>

        {/* Header */}
        <div style={{ marginBottom: '52px' }}>
          <p style={{ fontSize: '.7rem', fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: '#6090ff', marginBottom: '10px' }}>
            Acerca de
          </p>
          <h1 style={{ fontSize: 'clamp(1.7rem, 4vw, 2.4rem)', fontWeight: 800, color: '#e5e5e5', lineHeight: 1.2, marginBottom: '14px' }}>
            TUTLY - Tutoría que sí te destraba
          </h1>
        </div>

        {/* Information Card */}
        <div className="a-card">
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#e5e5e5', marginBottom: '16px' }}>
            Información del proyecto
          </h2>
          
          <p style={{ fontSize: '.9rem', color: '#a3a3a3', lineHeight: 1.75, marginBottom: '16px' }}>
            <strong>Este es un proyecto académico estudiantil</strong> de Ingeniería de Sistemas de Información de la Pontificia Universidad Católica del Ecuador (PUCE).
          </p>

          <p style={{ fontSize: '.9rem', color: '#a3a3a3', lineHeight: 1.75, marginBottom: '16px' }}>
            <strong>Asignatura:</strong> Emprendimiento Tecnológico
          </p>

          <p style={{ fontSize: '.9rem', color: '#a3a3a3', lineHeight: 1.75, marginBottom: '16px' }}>
            <strong>Metodología:</strong> Aprendizaje-servicio (Apt)
          </p>

          <p style={{ fontSize: '.9rem', color: '#a3a3a3', lineHeight: 1.75, marginBottom: '16px' }}>
            <strong>Coordinación de Aprendizaje-Servicio:</strong> PUCE
          </p>

          <p style={{ fontSize: '.9rem', color: '#a3a3a3', lineHeight: 1.75, marginBottom: '16px' }}>
            <strong>Tutor:</strong> Ing. Francisco Rodríguez, MsC - <a href="mailto:frodriguez@puce.edu.ec" style={{ color: '#7c9ef5', textDecoration: 'none' }}>frodriguez@puce.edu.ec</a>
          </p>

          <div style={{ 
            background: 'rgba(239,68,68,.1)', 
            border: '1px solid rgba(239,68,68,.3)',
            borderRadius: '10px', 
            padding: '16px', 
            marginTop: '24px',
          }}>
            <p style={{ fontSize: '.85rem', color: '#fca5a5', lineHeight: 1.5, margin: 0 }}>
              <strong>Advertencia:</strong> Este proyecto NO es un producto oficial de la PUCE. No se utilizan el nombre, logo, escudo ni colores oficiales de la institución.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div style={{ borderTop: '1px solid #1f1f1f', paddingTop: '28px', marginTop: '40px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
          <p style={{ fontSize: '.76rem', color: '#444' }}>
            © {new Date().getFullYear()} TUTLY - Proyecto académico PUCE
          </p>
          <Link to="/" style={{ fontSize: '.76rem', color: '#2F5BEA', textDecoration: 'none' }}>
            tutly.app
          </Link>
        </div>

      </div>
    </div>
  );
}
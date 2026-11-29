import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

/* ─── GLOBAL STYLES ──────────────────────────────────────────────────────── */
if (!document.getElementById('tutly-crear-styles')) {
  const s = document.createElement('style');
  s.id = 'tutly-crear-styles';
  s.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #0a0a0a; font-family: 'Inter', system-ui, sans-serif; }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(24px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    .ct-card { animation: fadeUp .6s cubic-bezier(.22,1,.36,1) both; }

    .ct-input {
      width: 100%; min-height: 120px; padding: 14px 16px;
      background: #0f0f0f; border: 1px solid #2a2a2a;
      border-radius: 10px; color: #e5e5e5;
      font-size: .93rem; font-family: 'Inter', sans-serif;
      resize: vertical;
      transition: border-color .18s ease, box-shadow .18s ease;
      outline: none;
    }
    .ct-input::placeholder { color: #555; }
    .ct-input:focus {
      border-color: #2F5BEA;
      box-shadow: 0 0 0 3px rgba(47,91,234,.18);
    }

    .ct-textarea {
      width: 100%; min-height: 120px; padding: 14px 16px;
      background: #0f0f0f; border: 1px solid #2a2a2a;
      border-radius: 10px; color: #e5e5e5;
      font-size: .93rem; font-family: 'Inter', sans-serif;
      resize: vertical;
      transition: border-color .18s ease, box-shadow .18s ease;
      outline: none;
    }
    .ct-textarea::placeholder { color: #555; }
    .ct-textarea:focus {
      border-color: #2F5BEA;
      box-shadow: 0 0 0 3px rgba(47,91,234,.18);
    }

    .ct-btn-primary {
      width: 100%; padding: 13px;
      background: linear-gradient(135deg, #2F5BEA, #7c3aed);
      color: #fff; font-weight: 700; font-size: .95rem;
      border: none; border-radius: 10px; cursor: pointer;
      font-family: 'Inter', sans-serif; letter-spacing: .03em;
      transition: opacity .18s ease, transform .18s ease, box-shadow .18s ease;
      box-shadow: 0 4px 20px rgba(47,91,234,.28);
    }
    .ct-btn-primary:hover:not(:disabled) {
      opacity: .88; transform: translateY(-1px);
      box-shadow: 0 8px 28px rgba(47,91,234,.4);
    }
    .ct-btn-primary:disabled { opacity: .45; cursor: not-allowed; }

    .ct-ai-warning {
      background: rgba(245,158,11,.12),
      border: 1px solid rgba(245,158,11,.35),
      borderRadius: 10px, padding: 16px, margin-bottom: '20px',
      border-left: 4px solid #f59e0b;
    }
    .ct-ai-warning-title { color: #f59e0b; font-weight: 600; margin-bottom: 8px; }

    @media (max-width: 480px) {
      .ct-card-wrap { padding: 24px 18px !important; }
    }
  `;
  document.head.appendChild(s);
}

export default function CrearTutoria() {
  const [pregunta, setPregunta] = useState('');
  const [imagen, setImagen] = useState(null);
  const [globalErr, setGlobalErr] = useState('');
  const [showResponse, setShowResponse] = useState(false);
  const navigate = useNavigate();

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setImagen(file);
    } else if (file) {
      setGlobalErr('Por favor selecciona una imagen válida (PNG, JPG, JPEG)');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setGlobalErr('');

    if (!pregunta.trim() && !imagen) {
      setGlobalErr('Por favor escribe tu duda o adjunta una imagen');
      return;
    }

    // Simular respuesta instantánea
    setTimeout(() => {
      setShowResponse(true);
      // Redirigir al dashboard después de mostrar la respuesta
      setTimeout(() => {
        navigate('/dashboard');
      }, 3000);
    }, 500);
  };

  if (success) {
    return (
      <div style={{
        background: '#0a0a0a', minHeight: '100vh', fontFamily: "'Inter', sans-serif",
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px',
      }}>
        <div className="l-success" style={{
          width: '100%', maxWidth: '420px',
          background: '#0f1a0f', border: '1px solid #1f4d1f',
          borderRadius: '16px', padding: '48px 36px', textAlign: 'center',
        }}>
          <div style={{
            width: '52px', height: '52px', borderRadius: '50%',
            background: 'linear-gradient(135deg, #16a34a, #22c55e)',
            margin: '0 auto 24px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, color: '#86efac', lineHeight: 1.6 }}>
            Pregunta enviada. Recibirás respuesta en unos minutos.
          </h2>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      background: '#0a0a0a', minHeight: '100vh', fontFamily: "'Inter', sans-serif",
      padding: '40px 20px', position: 'relative',
    }}>
      {/* Card */}
      <div className="ct-card" style={{
        width: '100%', maxWidth: '600px', position: 'relative', zIndex: 1,
        margin: '0 auto'
      }}>

        {/* Brand */}
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <Link to="/" style={{
            display: 'inline-block', padding: '8px 20px',
            border: '1px solid #333', borderRadius: '8px',
            color: '#a3a3a3', textDecoration: 'none', fontSize: '.85rem',
            marginBottom: '16px',
          }}>
            ← Volver
          </Link>
          <span style={{
            display: 'block', fontWeight: 900, fontSize: '1.4rem',
            letterSpacing: '.12em', marginBottom: '8px',
            background: 'linear-gradient(135deg, #2F5BEA, #7c3aed)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            TUTLY
          </span>
          <h1 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#e5e5e5' }}>
            Crear nueva tutoría
          </h1>
        </div>

        {/* IA Warning */}
        <div className="ct-ai-warning">
          <div className="ct-ai-warning-title">⚠️ Aviso de Inteligencia Artificial</div>
          <p style={{ fontSize: '.85rem', color: '#a3a3a3', lineHeight: 1.6 }}>
            Esta plataforma utiliza servicios de IA para generar respuestas a tus dudas.
            <br />
            <strong>NO escribas nombres propios ni datos de salud personales.</strong>
            <br />
            Evita compartir información sensible o privada en tus preguntas.
          </p>
        </div>

        {/* Form card */}
        <div className="ct-card-wrap" style={{
          background: '#1a1a1a', border: '1px solid #333',
          borderRadius: '14px', padding: '28px 24px',
        }}>

          {/* Global error */}
          {globalErr && (
            <div style={{
              background: 'rgba(239,68,68,.08)', border: '1px solid rgba(239,68,68,.25)',
              borderRadius: '8px', padding: '11px 14px', marginBottom: '20px',
              fontSize: '.84rem', color: '#f87171', fontWeight: 500,
            }}>
              {globalErr}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>

            {/* Question */}
            <div>
              <label htmlFor="tutoria-pregunta" style={{ display: 'block', fontSize: '.8rem', fontWeight: 600, color: '#a3a3a3', marginBottom: '7px', letterSpacing: '.03em' }}>
                Tu duda o pregunta
              </label>
              <textarea
                id="tutoria-pregunta"
                placeholder="Describe tu duda o escribe la pregunta que necesitas ayuda..."
                value={pregunta}
                onChange={e => setPregunta(e.target.value)}
                className="ct-textarea"
                required
              />
              <small style={{ color: '#666', marginTop: '4px' }}>Describe lo que no entiendes del ejercicio</small>
            </div>

            {/* Image upload */}
            <div>
              <label htmlFor="tutoria-imagen" style={{ display: 'block', fontSize: '.8rem', fontWeight: 600, color: '#a3a3a3', marginBottom: '7px', letterSpacing: '.03em' }}>
                Adjuntar imagen (opcional)
              </label>
              <input
                id="tutoria-imagen"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                style={{
                  padding: '12px',
                  background: '#0f0f0f',
                  border: '1px solid #2a2a2a',
                  borderRadius: '9px',
                  color: '#e5e5e5',
                  cursor: 'pointer'
                }}
              />
              {imagen && (
                <p style={{ fontSize: '.8rem', color: '#7c9ef5', marginTop: '6px' }}>
                  ✅ {imagen.name}
                </p>
              )}
              <small style={{ color: '#666', marginTop: '4px' }}>PNG, JPG, JPEG (máx. 5MB)</small>
            </div>

            {/* Submit */}
            <button type="submit" className="ct-btn-primary">
              Enviar pregunta
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
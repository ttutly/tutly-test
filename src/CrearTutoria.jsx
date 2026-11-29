import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createClient } from '@supabase/supabase-js';

/* ─── SUPABASE CONFIG ──────────────────────────────────────────────────────── */
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Usar instancia de Supabase global o crear una nueva
const getSupabase = () => {
  return createClient(supabaseUrl, supabaseAnonKey);
};

/* ─── GLOBAL STYLES ──────────────────────────────────────────────────────── */
if (!document.getElementById('tutly-crear-styles')) {
  const s = document.createElement('style');
  s.id = 'tutly-crear-styles';
  s.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #0a0a0a; font-family: 'Inter', system-ui, sans-serif; }
    @media (max-width: 480px) { .ct-card-wrap { padding: 24px 18px !important; } }
  `;
  document.head.appendChild(s);
}

export default function CrearTutoria() {
  const [pregunta, setPregunta] = useState('');
  const [imagen, setImagen] = useState(null);
  const [globalErr, setGlobalErr] = useState('');
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Verificar sesión al montar el componente
  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await getSupabase().auth.getUser();
      if (!user) {
        navigate('/login');
      } else {
        setUser(user);
        console.log('Usuario autenticado:', user.id);
      }
    };
    checkUser();
  }, [navigate]);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setImagen(file);
    } else if (file) {
      setGlobalErr('Por favor selecciona una imagen válida (PNG, JPG, JPEG)');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGlobalErr('');
    setLoading(true);

    if (!user) {
      navigate('/login');
      setLoading(false);
      return;
    }

    if (!pregunta.trim() && !imagen) {
      setGlobalErr('Por favor escribe tu duda o adjunta una imagen');
      setLoading(false);
      return;
    }

    const supabase = getSupabase();
    
    console.log('Creando tutoría para usuario:', user.id);
    console.log('Pregunta:', pregunta);

    // Guardar tutoría en Supabase - usando session user
    const { data, error } = await supabase.from('tutorias').insert({
      usuario_id: user.id,
      titulo: 'Tutoría: ' + (pregunta.substring(0, 50) || 'Sin título'),
      descripcion: pregunta,
      estado: 'pendiente'
    }).select();

    if (error) {
      console.error('Error al guardar tutoría:', error);
      setGlobalErr(error.message || 'Error al guardar la tutoría');
    } else {
      console.log('Tutoría creada:', data);
      // Redirigir al dashboard
      navigate('/dashboard');
    }

    setLoading(false);
  };

  // Si no hay usuario, mostrar loading
  if (!user) {
    return (
      <div style={{
        background: '#0a0a0a', minHeight: '100vh', fontFamily: "'Inter', sans-serif",
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}>
        <div style={{ 
          width: '50px', height: '50px', border: '3px solid #333',
          borderTopColor: '#2F5BEA', borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }} />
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
        <div style={{
          background: 'rgba(245,158,11,.12)',
          border: "1px solid rgba(245,158,11,.35)",
          borderRadius: '10px', padding: '16px', marginBottom: '20px',
          borderLeft: '4px solid #f59e0b',
        }}>
          <div style={{ color: '#f59e0b', fontWeight: 600, marginBottom: '8px' }}>
            ⚠️ Aviso de Inteligencia Artificial
          </div>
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

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>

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
                style={{
                  width: '100%', minHeight: '120px', padding: '13px 16px',
                  background: '#0f0f0f', border: '1px solid #2a2a2a',
                  borderRadius: '9px', color: '#e5e5e5',
                  fontSize: '.93rem', fontFamily: "'Inter', sans-serif'",
                  resize: 'vertical', outline: 'none'
                }}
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
            <button type="submit" style={{
              width: '100%', padding: '13px',
              background: 'linear-gradient(135deg, #2F5BEA, #7c3aed)',
              color: '#fff', fontWeight: 700, fontSize: '.93rem',
              border: 'none', borderRadius: '9px', cursor: 'pointer',
              fontFamily: "'Inter', sans-serif'", letterSpacing: '.03em'
            }} disabled={loading}>
              {loading ? 'Guardando...' : 'Crear tutoría'}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createClient } from '@supabase/supabase-js';

/* ─── SUPABASE CONFIG ──────────────────────────────────────────────────────── */
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

/* ─── GLOBAL STYLES ──────────────────────────────────────────────────────── */
if (!document.getElementById('tutly-panel-profesor-styles')) {
  const s = document.createElement('style');
  s.id = 'tutly-panel-profesor-styles';
  s.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #0a0a0a; font-family: 'Inter', system-ui, sans-serif; }
    @media (max-width: 480px) {
      .d-container { padding: 40px 16px !important; }
    }
  `;
  document.head.appendChild(s);
}

export default function PanelProfesor() {
  const [profesor, setProfesor] = useState(null);
  const [solicitudes, setSolicitudes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        navigate('/login');
        return;
      }
      
      // Cargar perfil de profesor
      const { data: profesorData, error: profesorError } = await supabase
        .from('profesores')
        .select('*')
        .eq('id', user.id)
        .single();
      
      if (profesorError) {
        setProfesor(null);
      } else {
        setProfesor(profesorData);
        
        // Cargar solicitudes
        const { data: solicitudesData, error: solicitudesError } = await supabase
          .from('solicitudes_tutoria')
          .select('*')
          .eq('profesor_id', user.id)
          .order('created_at', { ascending: false });
        
        if (solicitudesError) {
          setError(solicitudesError.message);
        } else {
          setSolicitudes(solicitudesData || []);
        }
      }
      
      setLoading(false);
    };

    fetchData();
  }, [navigate]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  const handleActualizarEstado = async (id, estado) => {
    await supabase
      .from('solicitudes_tutoria')
      .update({ estado })
      .eq('id', id);
    
    setSolicitudes(prev => 
      prev.map(s => s.id === id ? { ...s, estado } : s)
    );
  };

  if (loading) {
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
      background: '#0a0a0a', color: '#e5e5e5', minHeight: '100vh',
      fontFamily: "'Inter', system-ui, sans-serif",
    }}>
      {/* Header */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 100,
        background: 'rgba(10,10,10,.92)', backdropFilter: 'blur(16px)',
        padding: '16px clamp(18px,5vw,72px)', borderBottom: '1px solid #333',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between'
      }}>
        <Link to="/" style={{ 
          fontWeight: 900, fontSize: '1rem', letterSpacing: '.14em',
          background: 'linear-gradient(135deg, #2F5BEA, #7c3aed)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          textDecoration: 'none'
        }}>
          TUTLY
        </Link>
        <button onClick={handleLogout} style={{
          background: 'none', border: '1px solid #333',
          color: '#a3a3a3', cursor: 'pointer', fontSize: '.8rem',
          padding: '8px 16px', borderRadius: '8px'
        }}>
          Cerrar sesión
        </button>
      </header>

      {/* Main Content */}
      <main style={{
        padding: 'clamp(40px, 7vw, 80px) clamp(16px, 5vw, 40px)',
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          
          <h1 style={{ 
            fontSize: 'clamp(1.5rem, 3vw, 2rem)', 
            fontWeight: 800, 
            color: '#e5e5e5', 
            marginBottom: '24px'
          }}>
            Panel del Profesor
          </h1>
          
          {profesor && (
            <div style={{
              background: '#1a1a1a',
              border: '1px solid #333',
              borderRadius: '12px',
              padding: '24px',
              marginBottom: '24px',
            }}>
              <h2 style={{ 
                fontSize: '1.1rem', 
                fontWeight: 700, 
                color: '#e5e5e5',
                marginBottom: '12px'
              }}>
                {profesor.nombre}
              </h2>
              <p style={{ color: '#a3a3a3', marginBottom: '8px' }}>
                <strong>Institución:</strong> {profesor.institucion}
              </p>
              <p style={{ color: '#a3a3a3', marginBottom: '8px' }}>
                <strong>Materias:</strong> {profesor.materias?.join(', ') || 'No especificado'}
              </p>
              <p style={{ color: '#a3a3a3' }}>
                <strong>Título:</strong> {profesor.titulo || 'No especificado'}
              </p>
            </div>
          )}

          <section style={{
            background: '#1a1a1a',
            border: '1px solid #333',
            borderRadius: '12px',
            padding: '24px',
          }}>
            <h2 style={{ 
              fontSize: '1.1rem', 
              fontWeight: 700, 
              color: '#e5e5e5',
              marginBottom: '16px'
            }}>
              Solicitudes de tutoría ({solicitudes.length})
            </h2>
            
            {error && (
              <div style={{
                background: 'rgba(239,68,68,.08)',
                border: '1px solid rgba(239,68,68,.25)',
                borderRadius: '8px',
                padding: '16px',
                marginBottom: '20px',
                color: '#f87171',
              }}>
                {error}
              </div>
            )}

            {solicitudes.length === 0 ? (
              <p style={{ color: '#666', fontSize: '.9rem' }}>
                Aún no tienes solicitudes de tutoría.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {solicitudes.map(solicitud => (
                  <div key={solicitud.id} style={{
                    background: '#0a0a0a',
                    border: '1px solid #222',
                    borderRadius: '8px',
                    padding: '16px',
                  }}>
                    <h3 style={{ fontSize: '.95rem', fontWeight: 600, color: '#e5e5e5', marginBottom: '8px' }}>
                      {solicitud.titulo}
                    </h3>
                    <p style={{ fontSize: '.8rem', color: '#888', marginBottom: '8px' }}>
                      Estado: 
                      <span style={{ 
                        marginLeft: '8px',
                        color: solicitud.estado === 'resuelta' ? '#22c55e' : 
                               solicitud.estado === 'aceptada' ? '#3b82f6' : 
                               '#f59e0b'
                      }}>
                        {solicitud.estado || 'pendiente'}
                      </span>
                    </p>
                    <p style={{ fontSize: '.75rem', color: '#666', marginBottom: '12px' }}>
                      {solicitud.descripcion?.substring(0, 100)}...
                    </p>
                    
                    {solicitud.estado === 'pendiente' && (
                      <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                        <button 
                          onClick={() => handleActualizarEstado(solicitud.id, 'aceptada')}
                          style={{
                            padding: '6px 12px',
                            background: '#22c55e',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '4px',
                            fontSize: '.75rem',
                            cursor: 'pointer'
                          }}
                        >
                          Aceptar
                        </button>
                        <button 
                          onClick={() => handleActualizarEstado(solicitud.id, 'rechazada')}
                          style={{
                            padding: '6px 12px',
                            background: '#ef4444',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '4px',
                            fontSize: '.75rem',
                            cursor: 'pointer'
                          }}
                        >
                          Rechazar
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>

        </div>
      </main>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid #1f1f1f',
        padding: '26px clamp(18px,5vw,72px)',
        display: 'flex', flexWrap: 'wrap',
        alignItems: 'center', justifyContent: 'center',
        gap: '10px', textAlign: 'center',
      }}>
        <span style={{ fontSize: '.76rem', color: '#444' }}>
          © {new Date().getFullYear()} <strong style={{ color: '#a3a3a3' }}>TUTLY</strong>. Todos los derechos reservados.
        </span>
        <span style={{ color: '#333' }}>·</span>
        <a href="mailto:contacto@tutly.app" style={{ fontSize: '.76rem', color: '#7c9ef5', textDecoration: 'none' }}>
          Contacto
        </a>
      </footer>
    </div>
  );
}
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createClient } from '@supabase/supabase-js';

/* ─── SUPABASE CONFIG ──────────────────────────────────────────────────────── */
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

/* ─── GLOBAL STYLES ──────────────────────────────────────────────────────── */
if (!document.getElementById('tutly-dashboard-styles')) {
  const s = document.createElement('style');
  s.id = 'tutly-dashboard-styles';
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

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tutorias, setTutorias] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const getCurrentUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        navigate('/login');
        return;
      }
      
      setUser(user);
      
      // Cargar tutorías del usuario
      const { data: tutoriasData, error: tutoriasError } = await supabase
        .from('tutorias')
        .select('*')
        .eq('usuario_id', user.id)
        .order('created_at', { ascending: false });
      
      if (tutoriasError) {
        console.error('Error al cargar tutorías:', tutoriasError);
      } else {
        setTutorias(tutoriasData || []);
      }
      
      setLoading(false);
    };

    getCurrentUser();

    // Escuchar cambios en la sesión
    supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT') {
        setUser(null);
        navigate('/login');
      }
    });
  }, [navigate]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  const handleCrearTutoria = () => {
    navigate('/crear-tutoria');
  };

  if (loading) {
    return (
      <div style={{
        background: '#0a0a0a', minHeight: '100vh', fontFamily: "'Inter', sans-serif",
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}>
        <div style={{ 
          width: '50px', height: '50px', border: '3px solid #333',
          borderTopColor: '#2F5BEA', borderRadius: '50%', animation: 'spin 1s linear infinite'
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
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span style={{ fontSize: '.85rem', color: '#a3a3a3' }}>
            {user?.email}
          </span>
          <button onClick={handleLogout} style={{
            padding: '8px 16px', borderRadius: '8px',
            border: '1px solid #333', background: 'none',
            color: '#a3a3a3', cursor: 'pointer', fontSize: '.8rem'
          }}>
            Cerrar sesión
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="d-container" style={{
        padding: 'clamp(40px, 7vw, 80px) clamp(16px, 5vw, 40px)',
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          
          {/* Header */}
          <h1 style={{ 
            fontSize: 'clamp(1.5rem, 3vw, 2rem)', 
            fontWeight: 800, 
            color: '#e5e5e5', 
            marginBottom: '24px'
          }}>
            ¡Bienvenido a TUTLY!
          </h1>
          
          <p style={{ fontSize: '.95rem', color: '#a3a3a3', marginBottom: '32px' }}>
            Tu panel de tutorías asincrónicas. Aquí puedes crear nuevas tutorías o ver tus solicitudes previas.
          </p>

          {/* CTA Button */}
          <button 
            onClick={handleCrearTutoria}
            style={{
              display: 'inline-block',
              padding: '14px 36px',
              background: 'linear-gradient(135deg, #2F5BEA, #7c3aed)',
              color: '#fff',
              fontWeight: 700,
              fontSize: '.95rem',
              borderRadius: '10px',
              cursor: 'pointer',
              border: 'none',
              marginBottom: '32px',
              transition: 'opacity .18s ease, transform .18s ease',
            }}
          >
            Crear nueva tutoría
          </button>

          {/* Error Message */}
          {error && (
            <div style={{
              background: 'rgba(239,68,68,.08)',
              border: '1px solid rgba(239,68,68,.25)',
              borderRadius: '8px',
              padding: '16px',
              marginBottom: '20px',
              fontSize: '.9rem',
              color: '#f87171',
            }}>
              {error}
            </div>
          )}

          {/* Tutorías Section */}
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
              Tus tutorías ({tutorias.length})
            </h2>
            
            {tutorias.length === 0 ? (
              <p style={{ color: '#666', fontSize: '.9rem' }}>
                Aún no tienes tutorías creadas. ¡Crea una nueva usando el botón arriba!
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {tutorias.map(tutoria => (
                  <div key={tutoria.id} style={{
                    background: '#0a0a0a',
                    border: '1px solid #222',
                    borderRadius: '8px',
                    padding: '16px',
                  }}>
                    <h3 style={{ fontSize: '.95rem', fontWeight: 600, color: '#e5e5e5', marginBottom: '8px' }}>
                      {tutoria.titulo || 'Tutoría sin título'}
                    </h3>
                    <p style={{ fontSize: '.8rem', color: '#888', marginBottom: '8px' }}>
                      Estado: <span style={{ color: tutoria.estado === 'resuelta' ? '#22c55e' : '#f59e0b' }}>
                        {tutoria.estado || 'pendiente'}
                      </span>
                    </p>
                    <p style={{ fontSize: '.75rem', color: '#666' }}>
                      Creado: {new Date(tutoria.created_at).toLocaleDateString()}
                    </p>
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
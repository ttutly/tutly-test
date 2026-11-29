import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createClient } from '@supabase/supabase-js';

/* ─── SUPABASE CONFIG ──────────────────────────────────────────────────────── */
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

/* ─── GLOBAL STYLES ──────────────────────────────────────────────────────── */
if (!document.getElementById('tutly-buscar-styles')) {
  const s = document.createElement('style');
  s.id = 'tutly-buscar-styles';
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

export default function BuscarProfesores() {
  const [profesores, setProfesores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busqueda, setBusqueda] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfesores = async () => {
      setLoading(true);
      
      const { data, error } = await supabase
        .from('profesores')
        .select('*')
        .eq('disponible', true)
        .order('nombre');
      
      if (error) {
        console.error('Error al cargar profesores:', error);
      } else {
        setProfesores(data || []);
      }
      
      setLoading(false);
    };

    fetchProfesores();
  }, []);

  const handleFiltrar = (e) => {
    setBusqueda(e.target.value);
  };

  const profesoresFiltrados = profesores.filter(p => 
    p.nombre?.toLowerCase().includes(busqueda.toLowerCase()) ||
    p.materias?.some(m => m.toLowerCase().includes(busqueda.toLowerCase())) ||
    p.institucion?.toLowerCase().includes(busqueda.toLowerCase())
  );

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
        <button onClick={() => navigate('/dashboard')} style={{
          background: 'none', border: 'none', color: '#a3a3a3',
          cursor: 'pointer', fontSize: '.85rem', padding: '8px',
          display: 'flex', alignItems: 'center', gap: '8px'
        }}>
          ← Atrás
        </button>
        <span style={{ 
          fontWeight: 900, fontSize: '1rem', letterSpacing: '.14em',
          background: 'linear-gradient(135deg, #2F5BEA, #7c3aed)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          textDecoration: 'none'
        }}>
          TUTLY
        </span>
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
            Buscar Profesores
          </h1>
          
          {/* Search Bar */}
          <div style={{ marginBottom: '24px' }}>
            <input
              type="text"
              placeholder="Buscar por nombre, materia o institución..."
              value={busqueda}
              onChange={handleFiltrar}
              style={{
                width: '100%', padding: '13px 16px',
                background: '#0f0f0f', border: '1px solid #2a2a2a',
                borderRadius: '9px', color: '#e5e5e5',
                fontSize: '.93rem', fontFamily: "'Inter', sans-serif",
                outline: 'none'
              }}
            />
          </div>

          {/* Profesores List */}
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
              Profesores disponibles ({profesoresFiltrados.length})
            </h2>
            
            {loading ? (
              <div style={{ 
                width: '50px', height: '50px', border: '3px solid #333',
                borderTopColor: '#2F5BEA', borderRadius: '50%',
                animation: 'spin 1s linear infinite',
                margin: '20px auto'
              }} />
            ) : profesoresFiltrados.length === 0 ? (
              <p style={{ color: '#666', fontSize: '.9rem' }}>
                No se encontraron profesores. ¡Sé el primero en registrarte como profesor!
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {profesoresFiltrados.map(profesor => (
                  <div key={profesor.id} style={{
                    background: '#0a0a0a',
                    border: '1px solid #222',
                    borderRadius: '8px',
                    padding: '16px',
                  }}>
                    <h3 style={{ fontSize: '.95rem', fontWeight: 600, color: '#e5e5e5', marginBottom: '8px' }}>
                      {profesor.nombre}
                    </h3>
                    <p style={{ fontSize: '.8rem', color: '#888', marginBottom: '8px' }}>
                      {profesor.institucion} • {profesor.titulo}
                    </p>
                    <p style={{ fontSize: '.75rem', color: '#777', marginBottom: '12px' }}>
                      Materias: {profesor.materias?.join(', ') || 'No especificado'}
                    </p>
                    <Link 
                      to={`/solicitar-tutoria/${profesor.id}`} 
                      style={{
                        display: 'inline-block',
                        padding: '8px 16px',
                        background: 'linear-gradient(135deg, #2F5BEA, #7c3aed)',
                        color: '#fff',
                        borderRadius: '8px',
                        fontSize: '.8rem',
                        textDecoration: 'none',
                        transition: 'opacity .18s ease'
                      }}
                    >
                      Solicitar tutoría
                    </Link>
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
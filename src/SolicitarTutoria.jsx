import { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { createClient } from '@supabase/supabase-js';

/* ─── SUPABASE CONFIG ──────────────────────────────────────────────────────── */
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

/* ─── GLOBAL STYLES ──────────────────────────────────────────────────────── */
if (!document.getElementById('tutly-solicitar-styles')) {
  const s = document.createElement('style');
  s.id = 'tutly-solicitar-styles';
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

export default function SolicitarTutoria() {
  const { profesorId } = useParams();
  const [profesor, setProfesor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [solicitud, setSolicitud] = useState({
    titulo: '',
    descripcion: '',
    archivo: null
  });
  const [globalErr, setGlobalErr] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfesor = async () => {
      setLoading(true);
      
      const { data, error } = await supabase
        .from('profesores')
        .select('*')
        .eq('id', profesorId)
        .single();
      
      if (error) {
        console.error('Error al cargar profesor:', error);
      } else {
        setProfesor(data);
      }
      
      setLoading(false);
    };

    fetchProfesor();
  }, [profesorId]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setSolicitud(prev => ({ ...prev, archivo: file }));
    } else if (file) {
      setGlobalErr('Por favor selecciona una imagen válida (PNG, JPG, JPEG)');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGlobalErr('');

    if (!solicitud.titulo.trim() || !solicitud.descripcion.trim()) {
      setGlobalErr('Por favor completa el título y descripción');
      return;
    }

    // Subir archivo si existe
    let archivoUrl = null;
    if (solicitud.archivo) {
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('tutorias')
        .upload(`imagenes/${Date.now()}_${solicitud.archivo.name}`, solicitud.archivo);
      
      if (!uploadError) {
        archivoUrl = supabase.storage.from('tutorias').getPublicUrl(uploadData.path).data.publicUrl;
      }
    }

    // Crear solicitud
    const { error } = await supabase.from('solicitudes_tutoria').insert({
      estudiante_id: (await supabase.auth.getUser()).data.user?.id,
      profesor_id: profesorId,
      titulo: solicitud.titulo,
      descripcion: solicitud.descripcion,
      archivo_url: archivoUrl
    });

    if (error) {
      setGlobalErr(error.message || 'Error al enviar solicitud');
    } else {
      setSuccess(true);
    }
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

  if (!profesor) {
    return (
      <div style={{
        background: '#0a0a0a', minHeight: '100vh', fontFamily: "'Inter', sans-serif",
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}>
        <p style={{ color: '#f87171' }}>Profesor no encontrado</p>
      </div>
    );
  }

  return (
    <div style={{
      background: '#0a0a0a', minHeight: '100vh', fontFamily: "'Inter', sans-serif",
    }}>
      {/* Header */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 100,
        background: 'rgba(10,10,10,.92)', backdropFilter: 'blur(16px)',
        padding: '16px clamp(18px,5vw,72px)', borderBottom: '1px solid #333',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between'
      }}>
        <button onClick={() => navigate('/buscar-profesores')} style={{
          background: 'none', border: 'none', color: '#a3a3a3',
          cursor: 'pointer', fontSize: '.85rem', padding: '8px',
          display: 'flex', alignItems: 'center', gap: '8px'
        }}>
          ← Atrás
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
            Solicitar Tutoría
          </h1>
          
          <div style={{
            background: '#1a1a1a',
            border: '1px solid #333',
            borderRadius: '12px',
            padding: '24px',
          }}>
            <h2 style={{ 
              fontSize: '1rem', 
              fontWeight: 700, 
              color: '#e5e5e5',
              marginBottom: '12px'
            }}>
              Profesor: {profesor.nombre}
            </h2>
            <p style={{ color: '#a3a3a3', marginBottom: '16px' }}>
              {profesor.institucion} • {profesor.materias?.join(', ') || 'Especialista en tutoría'}
            </p>

            {globalErr && (
              <div style={{
                background: 'rgba(239,68,68,.08)', border: '1px solid rgba(239,68,68,.25)',
                borderRadius: '8px', padding: '11px 14px', marginBottom: '20px',
                fontSize: '.84rem', color: '#f87171', fontWeight: 500,
              }}>
                {globalErr}
              </div>
            )}

            {success ? (
              <div style={{
                background: 'rgba(34,195,86,.1)',
                border: '1px solid rgba(34,195,86,.3)',
                borderRadius: '8px', padding: '16px',
                textAlign: 'center', marginBottom: '20px',
              }}>
                <p style={{ color: '#22c55e', fontSize: '1rem' }}>
                  ✅ ¡Solicitud enviada! El profesor responderá en unas horas.
                </p>
                <button 
                  onClick={() => navigate('/dashboard')}
                  style={{
                    marginTop: '16px',
                    padding: '10px 20px',
                    background: 'linear-gradient(135deg, #2F5BEA, #7c3aed)',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                  }}
                >
                  Volver al Dashboard
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                {/* Título */}
                <div>
                  <label style={{ display: 'block', fontSize: '.8rem', fontWeight: 600, color: '#a3a3a3', marginBottom: '7px' }}>
                    Título de tu duda
                  </label>
                  <input
                    type="text"
                    placeholder="Ej: Necesito ayuda con fracciones"
                    value={solicitud.titulo}
                    onChange={(e) => setSolicitud(prev => ({ ...prev, titulo: e.target.value }))}
                    style={{
                      width: '100%', padding: '13px 16px',
                      background: '#0f0f0f', border: '1px solid #2a2a2a',
                      borderRadius: '9px', color: '#e5e5e5',
                      fontSize: '.93rem', fontFamily: "'Inter', sans-serif'",
                      outline: 'none'
                    }}
                  />
                </div>

                {/* Descripción */}
                <div>
                  <label style={{ display: 'block', fontSize: '.8rem', fontWeight: 600, color: '#a3a3a3', marginBottom: '7px' }}>
                    Descripción detallada
                  </label>
                  <textarea
                    placeholder="Describe tu duda o pregunta que necesitas ayuda..."
                    value={solicitud.descripcion}
                    onChange={(e) => setSolicitud(prev => ({ ...prev, descripcion: e.target.value }))}
                    style={{
                      width: '100%', minHeight: '120px', padding: '13px 16px',
                      background: '#0f0f0f', border: '1px solid #2a2a2a',
                      borderRadius: '9px', color: '#e5e5e5',
                      fontSize: '.93rem', fontFamily: "'Inter', sans-serif'",
                      resize: 'vertical', outline: 'none'
                    }}
                  />
                  <small style={{ color: '#666', marginTop: '4px' }}>
                    Explica con detalle lo que necesitas ayuda
                  </small>
                </div>

                {/* Imagen adjunta (opcional) */}
                <div>
                  <label style={{ display: 'block', fontSize: '.8rem', fontWeight: 600, color: '#a3a3a3', marginBottom: '7px' }}>
                    Imagen adjunta (opcional)
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    style={{
                      padding: '12px',
                      background: '#0f0f0f',
                      border: '1px solid #2a2a2a',
                      borderRadius: '9px',
                      color: '#e5e5e5',
                      cursor: 'pointer'
                    }}
                  />
                  <small style={{ color: '#666', marginTop: '4px' }}>
                    Sube una foto del ejercicio si es necesario
                  </small>
                </div>

                {/* Submit */}
                <button type="submit" style={{
                  width: '100%', padding: '13px',
                  background: 'linear-gradient(135deg, #2F5BEA, #7c3aed)',
                  color: '#fff', fontWeight: 700, fontSize: '.93rem',
                  border: 'none', borderRadius: '9px', cursor: 'pointer',
                  fontFamily: "'Inter', sans-serif'", letterSpacing: '.03em'
                }}>
                  Enviar solicitud
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
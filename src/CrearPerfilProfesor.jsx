import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createClient } from '@supabase/supabase-js';

/* ─── SUPABASE CONFIG ──────────────────────────────────────────────────────── */
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

/* ─── GLOBAL STYLES ──────────────────────────────────────────────────────── */
if (!document.getElementById('tutly-perfil-profesor-styles')) {
  const s = document.createElement('style');
  s.id = 'tutly-perfil-profesor-styles';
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

export default function CrearPerfilProfesor() {
  const [formData, setFormData] = useState({
    nombre: '',
    institucion: '',
    materias: '',
    titulo: '',
    experiencia: '',
    tarifa: ''
  });
  const [globalErr, setGlobalErr] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (globalErr) setGlobalErr('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGlobalErr('');

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      navigate('/login');
      return;
    }

    const { error } = await supabase.from('profesores').insert({
      id: user.id,
      nombre: formData.nombre,
      institucion: formData.institucion,
      materias: formData.materias.split(',').map(m => m.trim()),
      titulo: formData.titulo,
      experiencia: formData.experiencia,
      tarifa_hora: formData.tarifa ? parseFloat(formData.tarifa) : null,
      disponible: true
    });

    if (error) {
      setGlobalErr(error.message || 'Error al crear el perfil');
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div style={{
      background: '#0a0a0a', minHeight: '100vh', fontFamily: "'Inter', sans-serif",
      padding: 'clamp(40px, 7vw, 80px) clamp(16px, 5vw, 40px)',
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        
        {/* Header */}
        <Link to="/" style={{
          display: 'inline-block', padding: '8px 20px',
          border: '1px solid #333', borderRadius: '8px',
          color: '#a3a3a3', textDecoration: 'none', fontSize: '.85rem',
          marginBottom: '16px',
        }}>
          ← Volver al inicio
        </Link>

        <h1 style={{ 
          fontSize: 'clamp(1.5rem, 3vw, 2rem)', 
          fontWeight: 800, 
          color: '#e5e5e5', 
          marginBottom: '16px'
        }}>
          Crear perfil de profesor
        </h1>
        
        <p style={{ fontSize: '.95rem', color: '#a3a3a3', marginBottom: '32px' }}>
          Completa tu perfil para que los estudiantes puedan encontrarte.
        </p>

        {/* Form */}
        <div style={{
          background: '#1a1a1a', border: '1px solid #333',
          borderRadius: '14px', padding: '32px 28px',
        }}>
          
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
            {/* Nombre */}
            <div>
              <label style={{ display: 'block', fontSize: '.8rem', fontWeight: 600, color: '#a3a3a3', marginBottom: '7px' }}>
                Nombre completo
              </label>
              <input
                type="text"
                placeholder="Tu nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                style={{
                  width: '100%', padding: '13px 16px',
                  background: '#0f0f0f', border: '1px solid #2a2a2a',
                  borderRadius: '9px', color: '#e5e5e5',
                  fontSize: '.93rem', fontFamily: "'Inter', sans-serif'",
                  outline: 'none'
                }}
              />
            </div>

            {/* Institución */}
            <div>
              <label style={{ display: 'block', fontSize: '.8rem', fontWeight: 600, color: '#a3a3a3', marginBottom: '7px' }}>
                Institución / Escuela
              </label>
              <input
                type="text"
                placeholder="Ej: Instituto Bilingüe Guadalupano"
                name="institucion"
                value={formData.institucion}
                onChange={handleChange}
                style={{
                  width: '100%', padding: '13px 16px',
                  background: '#0f0f0f', border: '1px solid #2a2a2a',
                  borderRadius: '9px', color: '#e5e5e5',
                  fontSize: '.93rem', fontFamily: "'Inter', sans-serif'",
                  outline: 'none'
                }}
              />
            </div>

            {/* Materias */}
            <div>
              <label style={{ display: 'block', fontSize: '.8rem', fontWeight: 600, color: '#a3a3a3', marginBottom: '7px' }}>
                Materias que enseñas (separadas por coma)
              </label>
              <input
                type="text"
                placeholder="Ej: Matemáticas, Física, Química"
                name="materias"
                value={formData.materias}
                onChange={handleChange}
                style={{
                  width: '100%', padding: '13px 16px',
                  background: '#0f0f0f', border: '1px solid #2a2a2a',
                  borderRadius: '9px', color: '#e5e5e5',
                  fontSize: '.93rem', fontFamily: "'Inter', sans-serif'",
                  outline: 'none'
                }}
              />
            </div>

            {/* Título */}
            <div>
              <label style={{ display: 'block', fontSize: '.8rem', fontWeight: 600, color: '#a3a3a3', marginBottom: '7px' }}>
                Título académico
              </label>
              <input
                type="text"
                placeholder="Ej: Lic. en Matemáticas, Ing. Sistemas"
                name="titulo"
                value={formData.titulo}
                onChange={handleChange}
                style={{
                  width: '100%', padding: '13px 16px',
                  background: '#0f0f0f', border: '1px solid #2a2a2a',
                  borderRadius: '9px', color: '#e5e5e5',
                  fontSize: '.93rem', fontFamily: "'Inter', sans-serif'",
                  outline: 'none'
                }}
              />
            </div>

            {/* Experiencia */}
            <div>
              <label style={{ display: 'block', fontSize: '.8rem', fontWeight: 600, color: '#a3a3a3', marginBottom: '7px' }}>
                Experiencia (años)
              </label>
              <input
                type="number"
                placeholder="Ej: 5"
                name="experiencia"
                value={formData.experiencia}
                onChange={handleChange}
                style={{
                  width: '100%', padding: '13px 16px',
                  background: '#0f0f0f', border: '1px solid #2a2a2a',
                  borderRadius: '9px', color: '#e5e5e5',
                  fontSize: '.93rem', fontFamily: "'Inter', sans-serif'",
                  outline: 'none'
                }}
              />
            </div>

            {/* Tarifa */}
            <div>
              <label style={{ display: 'block', fontSize: '.8rem', fontWeight: 600, color: '#a3a3a3', marginBottom: '7px' }}>
                Tarifa por hora (opcional)
              </label>
              <input
                type="number"
                placeholder="Ej: 15.00"
                name="tarifa"
                value={formData.tarifa}
                onChange={handleChange}
                style={{
                  width: '100%', padding: '13px 16px',
                  background: '#0f0f0f', border: '1px solid #2a2a2a',
                  borderRadius: '9px', color: '#e5e5e5',
                  fontSize: '.93rem', fontFamily: "'Inter', sans-serif'",
                  outline: 'none'
                }}
              />
            </div>

            {/* Submit */}
            <button type="submit" style={{
              width: '100%', padding: '13px',
              background: 'linear-gradient(135deg, #2F5BEA, #7c3aed)',
              color: '#fff', fontWeight: 700, fontSize: '.93rem',
              border: 'none', borderRadius: '9px', cursor: 'pointer',
              fontFamily: "'Inter', sans-serif'", letterSpacing: '.03em'
            }}>
              Guardar perfil
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
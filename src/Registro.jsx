import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createClient } from '@supabase/supabase-js';

/* ─── SUPABASE CONFIG ──────────────────────────────────────────────────────── */
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

/* ─── GLOBAL STYLES ──────────────────────────────────────────────────────── */
if (!document.getElementById('tutly-registro-styles')) {
  const s = document.createElement('style');
  s.id = 'tutly-registro-styles';
  s.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #0a0a0a; font-family: 'Inter', system-ui, sans-serif; }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(24px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    .r-card    { animation: fadeUp .6s cubic-bezier(.22,1,.36,1) both; }

    .r-input {
      width: 100%; padding: 13px 16px;
      background: #0f0f0f; border: 1px solid #2a2a2a;
      border-radius: 9px; color: #e5e5e5;
      font-size: .93rem; font-family: 'Inter', sans-serif;
      transition: border-color .18s ease, box-shadow .18s ease;
      outline: none;
    }
    .r-input::placeholder { color: #555; }
    .r-input:focus {
      border-color: #2F5BEA;
      box-shadow: 0 0 0 3px rgba(47,91,234,.18);
    }

    .r-select {
      width: 100%; padding: 13px 16px;
      background: #0f0f0f; border: 1px solid #2a2a2a;
      border-radius: 9px; color: #e5e5e5;
      font-size: .93rem; font-family: 'Inter', sans-serif;
      transition: border-color .18s ease, box-shadow .18s ease;
      outline: none;
    }
    .r-select:focus {
      border-color: #2F5BEA;
      box-shadow: 0 0 0 3px rgba(47,91,234,.18);
    }

    .r-btn-primary {
      width: 100%; padding: 13px;
      background: linear-gradient(135deg, #2F5BEA, #7c3aed);
      color: #fff; font-weight: 700; font-size: .93rem;
      border: none; border-radius: 9px; cursor: pointer;
      font-family: 'Inter', sans-serif; letter-spacing: .03em;
      transition: opacity .18s ease, transform .18s ease, box-shadow .18s ease;
      box-shadow: 0 4px 20px rgba(47,91,234,.28);
    }
    .r-btn-primary:hover:not(:disabled) {
      opacity: .88; transform: translateY(-1px);
      box-shadow: 0 8px 28px rgba(47,91,234,.4);
    }
    .r-btn-primary:disabled { opacity: .45; cursor: not-allowed; }

    .r-checkbox {
      display: flex; align-items: center; gap: 10px;
      margin-top: 8px; padding: 12px 0;
    }
    .r-checkbox input { width: 18px; height: 18px; cursor: pointer; }
    .r-check-label { font-size: .85rem; color: #a3a3a3; cursor: pointer; }
    .r-check-label a { color: #7c9ef5; text-decoration: none; }

    @media (max-width: 480px) {
      .r-card-wrap { padding: 28px 20px !important; }
    }
  `;
  document.head.appendChild(s);
}

/* ─── COMPONENT ─────────────────────────────────────────────────────────── */
export default function Registro() {
  const [formData, setFormData] = useState({
    nombre: '',
    institucion: '',
    grado: '',
    correo: '',
    numeroEstudiante: '',
    rol: 'estudiante' // estudiante, profesor
  });
  const [aceptarPrivacidad, setAceptarPrivacidad] = useState(false);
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

    // Validaciones
    if (!formData.nombre.trim() || !formData.institucion.trim() || 
        !formData.grado.trim() || !formData.correo.trim()) {
      setGlobalErr('Por favor completa todos los campos obligatorios');
      return;
    }

    if (!aceptarPrivacidad) {
      setGlobalErr('Debes aceptar la política de privacidad para continuar');
      return;
    }

    // Validación básica de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.correo)) {
      setGlobalErr('Por favor ingresa un correo electrónico válido');
      return;
    }

    // Registrar usuario en Supabase
    const { data, error } = await supabase.auth.signUp({
      email: formData.correo,
      password: 'TUTLY2026' // Password por defecto
    });

    if (error) {
      setGlobalErr(error.message === 'User already registered' 
        ? 'El correo ya está registrado' 
        : error.message);
      return;
    }

    // Guardar perfil en la tabla profiles
    const { error: profileError } = await supabase.from('profiles').insert({
      id: data.user.id,
      nombre: formData.nombre,
      institucion: formData.institucion,
      grado: formData.grado,
      numero_estudiante: formData.numeroEstudiante || null,
      rol: formData.rol
    });

    if (profileError) {
      console.error('Error al crear perfil:', profileError);
    }

    // Redirigir al dashboard
    navigate('/dashboard');
  };

  return (
    <div style={{
      background: '#0a0a0a', minHeight: '100vh', fontFamily: "'Inter', sans-serif",
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '40px 20px', position: 'relative', overflow: 'hidden',
    }}>
      {/* Ambient blob */}
      <div style={{
        position: 'fixed', top: '-220px', left: '50%',
        width: '700px', height: '700px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(47,91,234,.15) 0%, transparent 70%)',
        animation: 'ambientGlow 7s ease-in-out infinite', pointerEvents: 'none',
      }} />

      {/* Card */}
      <div className="r-card" style={{ width: '100%', maxWidth: '480px', position: 'relative', zIndex: 1 }}>

        {/* Brand */}
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <span style={{
            display: 'block', fontWeight: 900, fontSize: '1.4rem',
            letterSpacing: '.12em', marginBottom: '10px',
            background: 'linear-gradient(135deg, #2F5BEA, #7c3aed)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            TUTLY
          </span>
          <h1 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#e5e5e5', marginBottom: '6px' }}>
            Crear cuenta
          </h1>
          <p style={{ fontSize: '.84rem', color: '#a3a3a3' }}>
            Únete para empezar a destrabar tus tareas
          </p>
        </div>

        {/* Form card */}
        <div className="r-card-wrap" style={{
          background: '#1a1a1a', border: '1px solid #333',
          borderRadius: '14px', padding: '32px 28px',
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

            {/* RolUsuario */}
            <div>
              <label htmlFor="registro-rol" style={{ display: 'block', fontSize: '.8rem', fontWeight: 600, color: '#a3a3a3', marginBottom: '7px', letterSpacing: '.03em' }}>
                Tipo de usuario <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <select
                id="registro-rol"
                name="rol"
                value={formData.rol}
                onChange={handleChange}
                className="r-select"
                required
              >
                <option value="estudiante">📚 Estudiante (busco ayuda)</option>
                <option value="profesor">👨‍🏫 Profesor (Ofrezco tutorías)</option>
              </select>
              <small style={{ color: '#666', marginTop: '4px' }}>
                Elige según tu perfil en la plataforma
              </small>
            </div>

            {/* Nombre */}
            <div>
              <label htmlFor="registro-nombre" style={{ display: 'block', fontSize: '.8rem', fontWeight: 600, color: '#a3a3a3', marginBottom: '7px', letterSpacing: '.03em' }}>
                Nombre completo <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <input
                id="registro-nombre"
                type="text"
                placeholder="Ej: Estudiante Uno"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                className="r-input"
                required
              />
              <small style={{ color: '#666', marginTop: '4px' }}>Para identificación y personalización</small>
            </div>

            {/* Institución */}
            <div>
              <label htmlFor="registro-institucion" style={{ display: 'block', fontSize: '.8rem', fontWeight: 600, color: '#a3a3a3', marginBottom: '7px', letterSpacing: '.03em' }}>
                Institución educativa <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <input
                id="registro-institucion"
                type="text"
                placeholder="Ej: Instituto Bilingüe Guadalupano"
                name="institucion"
                value={formData.institucion}
                onChange={handleChange}
                className="r-input"
                required
              />
              <small style={{ color: '#666', marginTop: '4px' }}>Filtramos contenido según el currículo</small>
            </div>

            {/* Grado/curso */}
            <div>
              <label htmlFor="registro-grado" style={{ display: 'block', fontSize: '.8rem', fontWeight: 600, color: '#a3a3a3', marginBottom: '7px', letterSpacing: '.03em' }}>
                Grado/curso <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <input
                id="registro-grado"
                type="text"
                placeholder="Ej: 2.º BGU, Paralelo A"
                name="grado"
                value={formData.grado}
                onChange={handleChange}
                className="r-input"
                required
              />
              <small style={{ color: '#666', marginTop: '4px' }}>Asignamos tutores según tu nivel</small>
            </div>

            {/* Correo */}
            <div>
              <label htmlFor="registro-correo" style={{ display: 'block', fontSize: '.8rem', fontWeight: 600, color: '#a3a3a3', marginBottom: '7px', letterSpacing: '.03em' }}>
                Correo electrónico <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <input
                id="registro-correo"
                type="email"
                placeholder="tu@correo.com"
                name="correo"
                value={formData.correo}
                onChange={handleChange}
                className="r-input"
                required
              />
              <small style={{ color: '#666', marginTop: '4px' }}>Para autenticación y comunicación importante</small>
            </div>

            {/* Término de privacidad */}
            <div className="r-checkbox">
              <input 
                type="checkbox" 
                id="privacidad-check"
                checked={aceptarPrivacidad}
                onChange={(e) => setAceptarPrivacidad(e.target.checked)}
              />
              <label htmlFor="privacidad-check" className="r-check-label">
                Leí y acepto la <Link to="/privacidad" style={{ color: '#7c9ef5' }} target="_blank">Política de Privacidad</Link>
                <span style={{ color: '#ef4444' }}>*</span>
              </label>
            </div>

            {/* Submit */}
            <button type="submit" className="r-btn-primary" style={{ marginTop: '4px' }}>
              Crear cuenta
            </button>
          </form>

          {/* Login link */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '10px', margin: '20px 0',
            justifyContent: 'center', color: '#444', fontSize: '.75rem'
          }}>
            <div style={{ flex: 1, height: '1px', background: '#222' }} />
            ¿Ya tienes cuenta?
            <div style={{ flex: 1, height: '1px', background: '#222' }} />
          </div>

          <Link to="/login" className="r-btn-primary" style={{
            background: 'transparent', border: '1px solid #333', color: '#e5e5e5',
            textDecoration: 'none', justifyContent: 'center', display: 'flex'
          }}>
            Iniciar Sesión
          </Link>

          {/* Back button */}
          <Link to="/" style={{
            display: 'block', textAlign: 'center', marginTop: '24px',
            color: '#7c9ef5', textDecoration: 'none', fontSize: '.85rem'
          }}>
            ← Volver a Inicio
          </Link>
        </div>

        {/* Footer note */}
        <p style={{ marginTop: '24px', fontSize: '.74rem', color: '#444', textAlign: 'center' }}>
          © {new Date().getFullYear()} TUTLY - Proyecto académico PUCE
        </p>
      </div>
    </div>
  );
}
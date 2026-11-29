-- ============================================================
-- CREAR TABLA DE PROFESORES Y ASOCIAR A USUARIOS
-- ============================================================

-- 1. Crear tabla de perfiles de profesores
CREATE TABLE IF NOT EXISTS profesores (
  id UUID REFERENCES auth.users NOT NULL PRIMARY KEY,
  nombre TEXT,
  institucion TEXT,
  materias TEXT[], -- Array de materias que enseña
  titulo TEXT, -- Título académico
  experiencia TEXT, -- Experiencia
  tarifa_hora DECIMAL(10,2), -- Precio por hora (opcional)
  disponible BOOLEAN DEFAULT true, -- Si está disponible para tutorías
  foto_url TEXT, -- URL de foto del profesor
  biografia TEXT, -- Biografía/profil
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Crear tabla de solicitudes de tutoría
CREATE TABLE IF NOT EXISTS solicitudes_tutoria (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  estudiante_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  profesor_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  titulo TEXT,
  descripcion TEXT,
  estado TEXT DEFAULT 'pendiente', -- pendiente, aceptada, rechazada, completada
  archivo_url TEXT, -- Imagen adjunta
  respuesta_audio_url TEXT, -- Respuesta del profesor
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Habilitar RLS
ALTER TABLE profesores ENABLE ROW LEVEL SECURITY;
ALTER TABLE solicitudes_tutoria ENABLE ROW LEVEL SECURITY;

-- 4. Políticas para profesores
CREATE POLICY "Users can view own profesor" ON profesores 
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profesor" ON profesores 
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Anyone can view profesores" ON profesores 
  FOR SELECT USING (true);

-- 5. Políticas para solicitudes de tutoría
CREATE POLICY "Students can view own solicitudes" ON solicitudes_tutoria 
  FOR SELECT USING (auth.uid() = estudiante_id);

CREATE POLICY "Professors can view own solicitudes" ON solicitudes_tutoria 
  FOR SELECT USING (auth.uid() = profesor_id);

CREATE POLICY "Students can create solicitudes" ON solicitudes_tutoria 
  FOR INSERT WITH CHECK (auth.uid() = estudiante_id);

CREATE POLICY "Professors can update own solicitudes" ON solicitudes_tutoria 
  FOR UPDATE USING (auth.uid() = profesor_id);
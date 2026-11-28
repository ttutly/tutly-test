-- ============================================================
-- USUARIOS DE PRUEBA PARA TUTLY
-- ============================================================
-- Ejecutar en Supabase SQL Editor o vía CLI
-- 
-- NOTA: Los usuarios de prueba son para uso académico únicamente
-- ============================================================

-- 1. USUARIO 1 - Estudiante Uno
insert into auth.users (
  id, 
  email, 
  encrypted_password, 
  email_confirmed_at,
  created_at,
  updated_at
) values (
  gen_random_uuid(),
  'prueba1@tutly.com',
  crypt('TUTLY2026', gen_salt('bf')), -- Contraseña: TUTLY2026
  now(),
  now(),
  now()
);

-- 2. USUARIO 2 - Estudiante Dos
insert into auth.users (
  id, 
  email, 
  encrypted_password, 
  email_confirmed_at,
  created_at,
  updated_at
) values (
  gen_random_uuid(),
  'prueba2@tutly.com',
  crypt('TUTLY2026', gen_salt('bf')), -- Contraseña: TUTLY2026
  now(),
  now(),
  now()
);

-- 3. USUARIO 3 - Estudiante Tres
insert into auth.users (
  id, 
  email, 
  encrypted_password, 
  email_confirmed_at,
  created_at,
  updated_at
) values (
  gen_random_uuid(),
  'prueba3@tutly.com',
  crypt('TUTLY2026', gen_salt('bf')), -- Contraseña: TUTLY2026
  now(),
  now(),
  now()
);

-- ============================================================
-- PERFILES DE ESTUDIANTE (tabla profiles)
-- Ejecutar después de crear los usuarios
-- ============================================================

-- Perfil 1
insert into public.profiles (
  id,
  nombre,
  institucion,
  grado,
  numero_estudiante,
  rol,
  created_at,
  updated_at
) values (
  (select id from auth.users where email = 'prueba1@tutly.com'),
  'Estudiante Uno',
  'Instituto Bilingüe Guadalupano',
  '2.º BGU, Paralelo A',
  '2024-001',
  'estudiante',
  now(),
  now()
);

-- Perfil 2
insert into public.profiles (
  id,
  nombre,
  institucion,
  grado,
  numero_estudiante,
  rol,
  created_at,
  updated_at
) values (
  (select id from auth.users where email = 'prueba2@tutly.com'),
  'Estudiante Dos',
  'Instituto Bilingüe Guadalupano',
  '3.º BGU, Paralelo B',
  '2024-002',
  'estudiante',
  now(),
  now()
);

-- Perfil 3
insert into public.profiles (
  id,
  nombre,
  institucion,
  grado,
  numero_estudiante,
  rol,
  created_at,
  updated_at
) values (
  (select id from auth.users where email = 'prueba3@tutly.com'),
  'Estudiante Tres',
  'Instituto Bilingüe Guadalupano',
  '1.º BGU, Paralelo A',
  NULL,
  'estudiante',
  now(),
  now()
);

-- ============================================================
-- ESTADOS INICIALES
-- ============================================================

-- Nota: Si la tabla profiles no existe, ejecutar:
-- create table public.profiles (
--   id uuid primary key references auth.users(id) on delete cascade,
--   nombre text not null,
--   institucion text,
--   grado text,
--   numero_estudiante text,
--   rol text default 'estudiante',
--   created_at timestamp default now(),
--   updated_at timestamp default now()
-- );
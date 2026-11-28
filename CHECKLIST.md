# Checklist de Preparación - TUTLY (Prueba del Lunes)

## ✅ Item 1: Revisión de repositorio
- [x] Verificar que no existan API keys, secretos ni archivos sensibles en el código
- [x] Verificar .env solo contiene claves públicas (SUPABASE_URL, ANON_KEY)
- [x] Verificar .gitignore incluye node_modules, .env.local, etc.
- [x] Configurar despliegue web con HTTPS (vercel.json con headers de seguridad)

## ✅ Item 2: Asegurar la base de datos
- [x] Claves de API están en .env (no hardcodeadas en el código)
- [x] Agregar headers de seguridad en vercel.json (HSTS, CSP, X-Frame-Options, etc.)
- [ ] Verificar reglas de acceso en Supabase (pendiente en consola)

## ✅ Item 3: Pantalla Acerca de
- [x] Crear componente AcercaDe.jsx
- [x] Incluir texto sobre proyecto académico PUCE
- [x] Mencionar asignatura Emprendimiento Tecnológico
- [x] Mencionar metodología de aprendizaje-servicio
- [x] Incluir coordinación y tutor Ing. Francisco Rodríguez
- [x] Aclarar que NO es producto oficial de la PUCE
- [x] NOS usar nombre, logo, escudo ni colores institucionales

## ✅ Item 4: Aviso de Versión beta
- [x] Badge "Versión beta" visible en primera pantalla (Landing.jsx)
- [x] Botón "Crear tu primera tutoría" como CTA alternativo

## ✅ Item 5: Aviso de IA
- [x] Aviso de IA en pantalla de escritura de texto (CrearTutoria.jsx)
- [x] Indicar que se envía a servicio de IA
- [x] Pedir no escribir nombres ni datos de salud

## ✅ Item 6: Correo de contacto
- [x] Usar contacto@tutly.app (correo del equipo)
- [x] NO usar correo institucional PUCE

## ✅ Item 7: Consentimiento al registrarse
- [x] Casilla sin marcar con texto "Leí y acepto la Política de Privacidad"
- [x] Enlace que abre la política de privacidad

## ✅ Item 8: Minimización de datos
- [x] Pedir solo datos indispensables:
  - Nombre completo
  - Institución educativa
  - Grado/curso
  - Correo electrónico
- [x] Número de estudiante es OPCIONAL
- [x] Documentar propósito de cada campo:
  - Nombre: identificación personalizada
  - Institución: filtrar contenido
  - Grado: asignar tutores por nivel
  - Correo: autenticación y comunicación

## ✅ Item 9: Evitar datos prohibidos
- [x] NO pedir cédula/ID de identidad
- [x] NO pedir dirección física
- [x] NO pedir notas reales de calificaciones
- [x] NO pedir datos de salud
- [x] NO pedir ubicación en vivo de menores

## ✅ Item 10: Opción de borrado
- [x] Botón "Eliminar mi cuenta" en política de privacidad
- [x] Confirmación antes de borrado (alert/confirm)

## ✅ Item 11: 3 usuarios de prueba
- [x] Crear archivo SQL de seed (supabase/migrations/...)
- [x] Usuarios: prueba1, prueba2, prueba3
- [x] Datos inventados: "Estudiante Uno, 2.º BGU, Paralelo A"

## ⏳ Item 12: Probar flujo principal (< 3 minutos)
- [ ] Iniciar sesión con usuario de prueba
- [ ] Crear nueva tutoría
- [ ] Verificar tiempo total < 3 minutos

## ⏳ Item 13: Probar conexión y dispositivos
- [ ] Probar con datos móviles
- [ ] Verificar HTTPS en navegador
- [ ] (Si app móvil) Instalar en 2 celulares distintos

## ⏳ Item 14: Configurar tope de gasto mensual
- [ ] Configurar en consola de IA/servidor
- [ ] Tomar captura de pantalla

## ⏳ Item 15: Capturas de evidencia
- [ ] Captura pantalla política de privacidad
- [ ] Captura pantalla versión beta
- [ ] Captura pantalla aviso IA
- [ ] Captura footer con contacto
- [ ] Captura vercel.json (headers HTTPS)
- [ ] Captura configuración gasto mensual
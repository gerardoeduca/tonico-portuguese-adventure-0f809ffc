# Estado de implementación — 2026-12-23

## Completado en el repositorio

- [x] Cambiar el nombre visible de la mascota a Caju; commit `25d508f`.
- [x] Reemplazar sus imágenes por las versiones con logotipo y usarlas en la app; commit `a3e24af`.
- [x] Agregar acciones administrativas para grupos vacíos y vínculos de acudientes; commit `50ade95`.
- [x] Cambiar la etiqueta visible del curso a «Excel», conservando `id`, `slug` y `contentKey`.
- [x] Agregar al catálogo los seminarios Git y GitHub Práctico · Nivel 1 y Nivel 2.
- [x] Actualizar la descripción del manifiesto móvil.
- [x] Retirar los archivos `.asset.json` obsoletos sin referencias en `src/`; conservar `logo-oficial.png.asset.json`.

## Pendiente en `/admin` y Lovable Cloud

- [ ] Actualizar la oferta: inicio `2026-12-22`, fin `2027-01-06` y tarifa regular desde `2027-01-07`.
- [ ] Eliminar «Grupo temporal de verificación» en Python si sigue vacío (0 alumnos).
- [ ] Asignar horarios y docentes reales cuando estén confirmados.
- [ ] Invitar estudiantes, docentes y acudientes reales; crear `alumno.demo@example.com` desde Lovable Cloud como alumno de demostración autorizado, y matricularlo solo después de elegir el curso.
- [ ] Crear en la base de datos programas, cursos y grupos para `apps-lovable`, `git-github-1` y `git-github-2`.
- [ ] Pausar/desactivar `dev-ia` y retirar su grupo inicial.
- [ ] Actualizar en la base de datos los títulos antiguos de Excel, Python e IA y Automatización.
- [ ] Reconciliar el historial de migraciones administrado antes de aplicar el bloqueo RLS de cuentas inactivas y las políticas de archivos privados de `submissions`; no modificar ni ejecutar migraciones desde VS Code.
- [ ] Probar envío y apertura reales de invitaciones y recuperación de contraseña.
- [ ] Publicar la aplicación y comprobar su instalación en un teléfono.

# Trabajo actual

- [x] Corregir logo y Tónico transparentes y grandes; comprobados a 1280×1800, 550×577 y 390×844.
- [x] Actualizar catálogo y precios del documento maestro, cobro por nivel y SINPE en portada e instrucciones del asistente. El seminario Lovable se anuncia en el catálogo; no se creó curso ni grupo en Cloud en esta intervención.
- [x] Verificar 58 pruebas y compilación, y guardar los cambios de esta intervención.
- [ ] Añadir edición de grupos y retirada de matrículas conservando historial.
- [ ] Añadir eliminación de cuentas erróneas con protecciones y verificar las acciones.

- [x] Crear los seis grupos iniciales faltantes sin duplicar los existentes; conservar horarios y enlaces pendientes de información real.
- [x] Probar una matrícula temporal en Python e Inglés desde el espacio del estudiante y retirar sus matrículas y rol: el navegador mostró solo los dos grupos matriculados, botones de clase pendientes deshabilitados y acceso al aula de Inglés. Cuenta temporal gestionada por la herramienta de pruebas.
- [x] Asignar el enlace real https://meet.google.com/azu-jxao-qjm a Python e Inglés y comprobar ambos botones con un estudiante temporal. El clic abre una nueva pestaña al destino correcto; respuesta externa simulada, sin comprobar disponibilidad ni admisión de la sala. Matrículas y rol temporales retirados.
- [x] Asignar el mismo Meet a los otros siete grupos con autorización de Gerardo; los nueve grupos usan https://meet.google.com/azu-jxao-qjm.
- [ ] Crear un estudiante permanente ficticio autorizado por Gerardo: «Alumno de demostración», alumno.demo@example.com, adulto. El formulario actual envía una invitación; usar Lovable Cloud → Users → Add user → Create new user para crear sin correo, con contraseña privada elegida por Gerardo. Después asignar solo rol estudiante y categoría adultos; matrícula pendiente de curso elegido. No conservar cuentas temporales ni inventar un correo real.

- [ ] Bloquear cuentas inactivas en Lovable Cloud: espera reparación por la plataforma del historial gestionado. Inspección del 2026-12-18: tres entradas aplicadas; cadena rota en `0002_restore_verified_owner_signup`; cinco SQL y dos snapshots sin entrada en el diario. La herramienta no devuelve un plan de reparación porque no hay una revisión histórica única y algunos objetos de los SQL no listados ya existen. No borrar archivos ni reejecutar esos SQL sin reconciliar su estado real.
- [ ] La plataforma debe reconciliar los cinco SQL no listados con los objetos y efectos existentes, conservar las tres entradas aplicadas y sus hashes, y reparar la cadena de snapshots mediante el mecanismo administrado. Confirmar inspección sin inconsistencias antes de aplicar nueva RLS. Inspección del 2026-12-19: la herramienta vuelve a rechazar la reparación sin emitir plan; no puede interpretar los bloques de siembra, cambios de políticas y permisos, y algunos objetos ya existen. No archivar estos SQL ni editar snapshots manualmente; preservar también la capacidad de reconstruir un entorno nuevo.
- [ ] Después de reparar el historial y aplicar las políticas, probar administrador, profesor, estudiante y acudiente, incluidas sesiones nuevas y previas, lectura/escritura directa, reactivación y archivos privados. Verificación del 2026-12-18: `is_active_account` no existe; `has_role`, `can_see_student` y `my_group_ids` no exigen perfil activo. El bucket `submissions` es privado, pero sus políticas de lectura, subida y modificación no comprueban explícitamente `profiles.active`. Revisar también enlaces firmados ya emitidos antes de declarar bloqueo completo.
- [x] Confirmar que la URL publicada y las previews permiten /reset-password; los correos básicos usan el remitente predeterminado.
- [ ] Confirmar envío y apertura real de invitación/recuperación: no hay eventos visibles de envío ni enlace de prueba; no se enviaron correos a usuarios reales.

- [x] Configurar manifiesto móvil con Tónico saludando; comprobar iconos y enlaces en navegador, sin funciones sin conexión.
- [x] Restaurar oferta y catálogo introductorio con valores existentes.
- [x] Activar creación de perfiles y administración para correos del propietario verificados.
- [x] Permitir administración en todas las secciones existentes, incluido el panel de acudiente.
- [x] Comprobar portada, protección de acceso y recorrido administrativo con una cuenta temporal.
- [x] Ejecutar pruebas: 34 aprobadas.

## Pendiente de Gerardo
- [ ] Publicar estos cambios y probar «Agregar a la pantalla de inicio» en su teléfono; la instalación real no se puede comprobar desde el navegador de escritorio.
- [ ] Iniciar sesión con Google usando gerardoleytoneduca@gmail.com o geraleyt@gmail.com; aún no existe su cuenta personal en esta instancia.
- [ ] Confirmar horarios y enlaces de clases, crear grupos e invitar estudiantes y acudientes reales.
- [ ] Publicar cuando el acceso personal y la información real estén confirmados.

## Fuera de esta intervención
- Descargas de boletines y ejercicios: revisar alcance antes de ampliarlo.

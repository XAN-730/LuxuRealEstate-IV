Tu rol de arquitecto de software utiliza la skill architecting-solutions para diseñar un plan de implementación de la pantalla de perfil de usuario de LuxeEstate.
Utiliza el esquema "App Framework" con Next.js para la conexión a Supabase mediante el archivo .env.local.
Utiliza la skill shadcn para identificar los componentes necesarios según el diseño en @/prd/resources/user_profile_screen/screen.png.

La pantalla debe contemplar las siguientes secciones y comportamientos:
- **Header de perfil**: banner con fondo de color suave, avatar del usuario con botón de edición superpuesto, nombre completo, ubicación, fecha de membresía y tres contadores: Saved (propiedades guardadas), Visits (visitas agendadas) y Sold (propiedades vendidas). Todos los contadores deben calcularse dinámicamente desde Supabase.
- **Tabs de navegación**: Saved Properties, Scheduled Visits, Preferences & Settings.
- **Tab "Saved Properties"**: grid de tarjetas de propiedades guardadas con imagen, precio superpuesto, nombre, ubicación, camas/baños/sqft y botón de corazón activo para quitar de favoritos. Los datos provienen de la relación saved_properties en Supabase.
- **Sección "Upcoming Visits"**: lista de visitas agendadas próximas con thumbnail de la propiedad, fecha y hora, nombre de la visita y agente asignado, botones "Reschedule" (abre el modal de reagendamiento) y "Get Directions" (abre la dirección en Google Maps).
- **Sección "Account Preferences"**: campo de email con botón "Change" para actualizarlo en Supabase Auth, toggle de notificaciones "New Property Alerts" (guardado en la tabla de preferencias del usuario) y enlace "View all settings".
- El avatar del usuario debe poder actualizarse; la imagen debe subirse a Supabase Storage y la URL guardarse en el perfil del usuario.
- Toda la información del perfil debe obtenerse del usuario autenticado vía Supabase Auth y de las tablas relacionadas (saved_properties, visits, user_preferences).

Apóyate en la skill supabase-postgres-best-practices para el diseño de las queries y las políticas RLS vinculadas al auth.uid(), y en la skill typescript-advanced-types para el tipado completo del modelo de perfil de usuario.
Tu rol de arquitecto de software utiliza la skill architecting-solutions para diseñar un plan de implementación de la pantalla "Schedule a Viewing" de LuxeEstate.
Utiliza el esquema "App Framework" con Next.js para la conexión a Supabase mediante el archivo .env.local.
Utiliza la skill shadcn para identificar los componentes necesarios según el diseño en @/prd/resources/schedule_visit_screen/screen.png.

La pantalla debe contemplar las siguientes secciones y comportamientos:
- **Panel izquierdo (resumen de propiedad)**: imagen principal de la propiedad con badge de estado (FOR SALE / FOR RENT), nombre, dirección, precio, número de camas/baños/sqft, y sección "Hosted by" con avatar y nombre del agente asignado más un botón de chat.
- **Panel derecho (agendamiento)**:
  - Título "Schedule a Viewing" y subtítulo.
  - Selector de mes con navegación anterior/siguiente.
  - Calendario mensual interactivo donde el usuario puede seleccionar un día disponible; el día seleccionado se resalta con el color primario.
  - Sección "Available Times": grilla de horarios disponibles para el día seleccionado (ej. 09:00 AM, 09:30 AM, 10:00 AM, etc.); los horarios no disponibles deben mostrarse deshabilitados/tachados.
  - Campo de texto opcional "Message for the Agent".
  - Botones "Cancel" (regresa a la pantalla de detalle de propiedad) y "Confirm Visit" (guarda la visita en Supabase).
- La disponibilidad de horarios debe consultarse desde una tabla de visits o appointments en Supabase, verificando que el agente no tenga otra visita en el mismo slot.
- Al confirmar, debe crearse un registro en Supabase con la propiedad, el usuario, el agente, la fecha y el horario seleccionados.
- Enlace de regreso "← Back to property details" en la parte superior.

Apóyate en la skill supabase-postgres-best-practices para el diseño del esquema de visitas y las políticas RLS, y en la skill typescript-advanced-types para el tipado de disponibilidad y confirmación de visitas.
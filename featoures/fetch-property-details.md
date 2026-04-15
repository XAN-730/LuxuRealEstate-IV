Tu rol de arquitecto de software utiliza la skill architecting-solutions para diseñar un plan de implementación de la pantalla de detalle de propiedad de LuxeEstate.
Utiliza el esquema "App Framework" con Next.js para la conexión a Supabase mediante el archivo .env.local.
Utiliza la skill shadcn para identificar los componentes necesarios según el diseño en @/prd/resources/property_details_screen/screen.png.

La pantalla debe contemplar las siguientes secciones y comportamientos:
- **Galería de imágenes**: imagen principal en gran formato con botón "View All Photos"; carrusel de miniaturas secundarias en la parte inferior. Las imágenes provienen de Supabase Storage.
- **Badges**: etiquetas contextuales PREMIUM y NEW superpuestas sobre la imagen principal.
- **Panel lateral (sticky)**: precio de la propiedad, dirección, información del agente asignado (avatar, nombre, badge "Top Rated Agent"), botones "Schedule Visit" (redirige a la pantalla de agendamiento) y "Contact Agent", y widget de mapa con botón "View on Map".
- **Property Features**: tarjetas con iconos para Square Meters, Bedrooms, Bathrooms y Garage.
- **About this home**: descripción completa con opción "Read more →" para expandir el texto si supera cierto límite de caracteres.
- **Amenities**: lista de amenidades en dos columnas con iconos de check.
- **Estimated Payment**: banner con pago mensual estimado (calculado con un 20% de entrada por defecto) y botón "Calculate Mortgage" que abre un modal o panel de calculadora.

Todos los datos de la propiedad deben obtenerse desde la tabla properties de Supabase usando el ID de la propiedad como parámetro de ruta dinámica (ej. /properties/[id]). Implementa manejo de estado de carga (skeleton) y de error (not found). Apóyate en la skill supabase-postgres-best-practices para las queries y en la skill typescript-advanced-types para el tipado del modelo de propiedad.
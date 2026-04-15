Tu rol de arquitecto de software utiliza la skill architecting-solutions para diseñar un plan de implementación del modal de "Filters" de LuxeEstate.
Utiliza el esquema "App Framework" con Next.js para la conexión a Supabase mediante el archivo .env.local.
Utiliza la skill shadcn para identificar los componentes necesarios según el diseño en @/prd/resources/search_filters_screen/screen.png.

El modal debe contemplar las siguientes secciones y comportamientos:
- **Location**: campo de texto con icono de pin para ingresar ciudad o zona (ej. "San Francisco, CA").
- **Price Range**: slider de doble punto (min/max) con valores mostrados en tiempo real sobre el slider; campos de texto editables MIN PRICE y MAX PRICE sincronizados con el slider.
- **Property Type**: select/dropdown con opciones: Any Type, House, Apartment, Villa, Penthouse.
- **Bedrooms / Bathrooms**: controles de incremento/decremento con valor mínimo (ej. "3+" y "2+") que indican cantidad mínima requerida.
- **Amenities & Features**: grupo de chips/toggles seleccionables (Swimming Pool, Gym, Parking, Air Conditioning, High-speed Wifi, Patio / Terrace); los chips activos deben mostrar un indicador visual diferenciado (color y punto de acento).
- **Acciones**: botón "Clear all filters" (resetea todos los campos a sus valores por defecto) y botón "Show X Homes →" que aplica los filtros y muestra el conteo de resultados en tiempo real consultando la tabla properties de Supabase con los filtros activos.
- El conteo de resultados en el botón debe actualizarse de forma reactiva cada vez que el usuario modifique cualquier filtro, ejecutando una query de conteo en Supabase con los parámetros seleccionados.
- Los filtros activos deben poder persistirse como query params en la URL para permitir compartir búsquedas filtradas.

Apóyate en la skill supabase-postgres-best-practices para el diseño de las queries de filtrado y conteo, y en la skill typescript-advanced-types para el tipado del objeto de filtros.
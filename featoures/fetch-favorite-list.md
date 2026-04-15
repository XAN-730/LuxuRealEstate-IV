Tu rol de arquitecto de software utiliza la skill architecting-solutions para diseñar un plan de implementación de la pantalla "Your Favorites" (Saved Homes) de LuxeEstate.
Utiliza el esquema "App Framework" con Next.js para la conexión a Supabase mediante el archivo .env.local.
Utiliza la skill shadcn para identificar los componentes necesarios según el diseño en @/prd/resources/favorites_list_screen/screen.png.

La pantalla debe contemplar las siguientes funcionalidades:
- **Encabezado**: título "Your Favorites" y subtítulo dinámico que indique el número exacto de propiedades guardadas por el usuario autenticado (ej. "You have 4 saved properties waiting for you.").
- **Controles de vista**: selector "Sort by: Date Added" con opciones de ordenamiento (Date Added, Price: Low to High, Price: High to Low), y toggle entre vista de cuadrícula (grid) y lista (list).
- **Tarjetas de propiedades**: mostrar imagen principal, badges contextuales (NEW LISTING, PRICE DROP), precio actual, precio anterior tachado en caso de rebaja, dirección, número de camas, baños y área en sqft, botón de corazón activo (ya guardado) para permitir quitar de favoritos, y botón de acción ("Book Visit" o "Schedule Tour" según el tipo).
- **Tarjeta "Discover More"**: cuando el total de propiedades guardadas no llene una fila completa, mostrar una tarjeta especial con botón "Browse Listings" que redirija al home.
- Las propiedades favoritas deben obtenerse desde Supabase a partir de una tabla de relación (ej. saved_properties) vinculada al usuario autenticado.
- Al quitar una propiedad de favoritos, debe eliminarse el registro correspondiente en Supabase y reflejarse en tiempo real en la UI sin recargar la página.

Apóyate en la skill supabase-postgres-best-practices para el diseño del esquema de favoritos y las políticas RLS, y en la skill typescript-advanced-types para el tipado de las propiedades y el estado de guardado.
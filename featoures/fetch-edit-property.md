Tu rol de arquitecto de software utiliza la skill architecting-solutions para diseñar un plan de implementación del formulario "Add New Property" del panel administrativo de Estates.
Utiliza el esquema "App Framework" con Next.js para la conexión a Supabase mediante el archivo .env.local.
Utiliza la skill shadcn para identificar los componentes necesarios según el diseño en @/prd/resources/add_edit_property_form/screen.png.

El formulario debe contemplar las siguientes secciones y comportamientos:
- **Basic Information**: campos Property Title (texto, obligatorio), Price (numérico, obligatorio), Status (select: For Sale / For Rent), Property Type (select: Apartment, House, Villa, Penthouse).
- **Description**: editor de texto enriquecido con soporte para negrita, cursiva y listas; límite de 2000 caracteres con contador en tiempo real.
- **Gallery**: zona de drag & drop para subir imágenes (JPG, PNG, WEBP; máx. 5MB por imagen); la primera imagen cargada se marcará automáticamente como MAIN; debe permitir agregar más imágenes y eliminarlas individualmente. Las imágenes deben almacenarse en Supabase Storage.
- **Location**: campo de dirección con texto libre y previsualización de mapa embebido.
- **Details**: campos Area (m²), Year Built, y controles numéricos de incremento/decremento para Bedrooms, Bathrooms y Parking.
- **Amenities**: grupo de checkboxes (Swimming Pool, Garden, Air Conditioning, Smart Home).

El formulario debe contar con dos acciones principales: "Save Draft" (guarda sin publicar) y "Save Property" (guarda y publica en la tabla properties de Supabase). Implementa validación de campos obligatorios antes de permitir el guardado. Toda la lógica de escritura debe respetar las políticas de Row-Level Security (RLS) definidas en Supabase, apoyándote en la skill supabase-postgres-best-practices.
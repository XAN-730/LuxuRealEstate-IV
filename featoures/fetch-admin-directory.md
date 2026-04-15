Tu rol de arquitecto de software utiliza la skill architecting-solutions para diseñar un plan de implementación de la pantalla "User Directory" del panel administrativo de LuxeEstate.
Utiliza el esquema "App Framework" con Next.js para la conexión a Supabase mediante el archivo .env.local.
Utiliza la skill shadcn para identificar los componentes necesarios según el diseño en @/prd/resources/admin_user_directory_cards/screen.png.

La pantalla debe contemplar las siguientes funcionalidades:
- **Encabezado**: título "User Directory", subtítulo descriptivo, barra de búsqueda por nombre o email, y botón "+ Add User".
- **Tabs de filtrado**: All Users, Agents, Brokers, Admins; al seleccionar un tab se filtra la tabla en tiempo real.
- **Tabla de usuarios**: columnas USER DETAILS (avatar, nombre, email, ID), ROLE & STATUS (badge de rol + badge de estado: Active / Away / Inactive), PERFORMANCE (propiedades asignadas y ventas YTD o nivel de acceso según el rol) y ACTIONS.
- **Acción "Change Role"**: dropdown que permite asignar Administrator, Broker, Agent, Viewer o Suspend User directamente desde la tabla, con confirmación antes de aplicar el cambio. El cambio debe actualizarse en la tabla de usuarios de Supabase.
- **Paginación**: implementar paginación con lotes de 5 usuarios por página; mostrar contador "Showing X to Y of Z users" y controles de navegación numérica.
- La fila actualmente seleccionada o en edición debe resaltarse con un fondo de color diferenciado.

Toda la lógica de lectura y escritura debe respetar las políticas de Row-Level Security (RLS) de Supabase. Apóyate en la skill supabase-postgres-best-practices para el diseño de las queries y en la skill typescript-advanced-types para tipar correctamente los roles y estados de usuario.
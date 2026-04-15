Tu rol de arquitecto de software utiliza la skill architecting-solutions para diseñar un plan de implementación de la pantalla de autenticación "Welcome to LuxeEstate".
Utiliza el esquema "App Framework" con Next.js y Supabase Auth mediante el archivo .env.local.
Utiliza la skill shadcn para identificar los componentes necesarios según el diseño en @/prd/resources/social_login_and_registration/screen.png.

La pantalla debe contemplar las siguientes funcionalidades:
- **Branding**: logo de LuxeEstate centrado, título "Welcome to LuxeEstate" y subtítulo "Unlock exclusive properties worldwide.".
- **Métodos de autenticación OAuth**:
  - Botón "Continue with Google": integración con el proveedor Google de Supabase Auth.
  - Botón "Continue with GitHub": integración con el proveedor GitHub de Supabase Auth.
  - Ambos botones deben mostrar el ícono oficial del proveedor correspondiente.
- **Registro**: enlace "Don't have an account? Sign up" que redirige al flujo de registro.
- **Footer**: enlaces a Privacy Policy, Terms of Service y Help Center.
- Tras una autenticación exitosa, el usuario debe ser redirigido al home (/) o a la ruta protegida que intentaba acceder anteriormente (returnTo).
- Implementar middleware de Next.js para proteger rutas privadas y redirigir al login si el usuario no está autenticado.
- Gestionar la sesión del usuario mediante Supabase Auth SSR (@supabase/ssr) para garantizar compatibilidad con Server Components.

Apóyate en la skill supabase-postgres-best-practices para la configuración de RLS vinculada al auth.uid() y en la skill next-best-practices para el manejo correcto del middleware de autenticación en el App Router.
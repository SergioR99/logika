# React Admin Actions Dashboard

Aplicación web desarrollada en **React + TypeScript** que implementa un flujo completo de autenticación y un dashboard administrativo para la gestión de acciones, consumiendo APIs externas.
El objetivo del proyecto es demostrar buenas prácticas de frontend moderno, manejo de estado, consumo de APIs, control de autenticación y manejo de estados de UI.

---

## 🚀 Funcionalidades principales

### 🔐 Autenticación
- Login con validaciones básicas (email válido y campos obligatorios).
- Consumo del endpoint de autenticación.
- Almacenamiento del token en cookies.
- Protección de rutas privadas.
- Cierre de sesión limpiando token y estado.

### 📊 Dashboard
- Listado paginado de acciones administrativas.
- Estados de UI: loading, empty state y error.
- Envío del token en cada request.
- Formateo de fechas y manejo de textos largos.
- Paginación mostrando rangos (ej: 1–10 de 40).

### ➕ Crear acción
- Modal controlado mediante Redux para apertura/cierre.
- Formulario con validaciones básicas.
- Feedback visual de éxito y error.
- Creación de nuevas acciones vía API.
- Refresco del listado tras creación exitosa.

---

### 💻 Justificación de decisiones técnicas

- React + TypeScript: tipado estático, mayor seguridad y mejor experiencia de desarrollo.
- React Router: manejo de navegación y rutas protegidas.
- Redux Toolkit: manejo global de estado UI (modales) de forma predecible y escalable.
- Context API: manejo de autenticación (usuario y sesión).
- React Hook Form: formularios performantes y con validaciones simples.
- Axios: consumo de APIs y manejo de headers.
- Tailwind CSS: estilos rápidos, consistentes y reutilizables sin sobrecargar CSS.

### ⚠️ Ambigüedades y decisiones de implementación

Payload del endpoint /admin-add
El endpoint de creación (POST /api/v1/actions/admin-add) no documenta explícitamente su payload.

Decisión tomada:
- El payload fue inferido a partir de la respuesta del endpoint de listado (GET /actions).
- Se asumieron los campos name, description e icon.
- Durante las pruebas se identificó que:
    - El endpoint no acepta application/json.
    - Requiere multipart/form-data, incluso cuando no se adjuntan archivos.

Implementación:
- El frontend envía siempre los datos usando FormData.
- Si se adjunta un archivo (icon), se incluye en el mismo formulario.

### 🧪 Calidad y validaciones

El proyecto incluye un archivo QA_CHECKLIST.md donde se documentan los escenarios funcionales probados manualmente, cubriendo:

- Autenticación
- Dashboard
- Creación de acciones
- Seguridad básica

### ▶️ Ejecución del proyecto

npm install
npm run dev
# QA Checklist

## 🔐 Autenticación

- [x] El formulario de login valida email obligatorio
- [x] El formulario de login valida formato de email
- [x] El formulario de login valida contraseña obligatoria
- [x] Se muestra loader durante la autenticación
- [x] Se muestra mensaje de error si las credenciales son inválidas
- [x] El token se guarda en cookie al autenticarse
- [x] El usuario autenticado es redirigido al Dashboard
- [x] El usuario no autenticado no puede acceder al Dashboard

## 📊 Dashboard – Listado

- [x] Se muestra loader mientras se consume el API
- [x] Se muestra empty state cuando no hay resultados
- [x] Se muestra mensaje de error si falla el API
- [x] El token se envía en cada request
- [x] La tabla renderiza correctamente los datos
- [x] La fecha se formatea de forma legible
- [x] La paginación muestra rangos correctos (ej: 1–10 de 40)
- [x] El cambio de página no desmonta la vista

## ➕ Crear acción (Modal)

- [x] El botón "Crear acción" abre el modal
- [x] El modal puede cerrarse manualmente
- [x] El formulario valida campos requeridos
- [x] El formulario muestra feedback visual de error
- [x] El formulario muestra feedback visual de éxito

## 🔐 Autorización y Seguridad

- [x] El token se envía como Bearer Token
- [x] El token se extrae correctamente desde cookies
- [x] El usuario puede cerrar sesión
- [x] Al cerrar sesión se limpia el token y estado de auth
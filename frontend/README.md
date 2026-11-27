# Frontend de gestión de cursos

Angular 21 conectado a la API de cursos mediante solicitudes relativas a `/api/curso`. Durante el desarrollo, `proxy.conf.json` envía `/api/**` al backend en `http://127.0.0.1:5226`.

## Iniciar

1. Inicia primero el backend con `dotnet run --launch-profile http` desde su carpeta.
2. En esta carpeta, ejecuta `npm ci` y luego `npm start`.
3. Abre <http://localhost:4200/>. La lista, creación, cambio de estado y eliminación usan la API.

El backend y el frontend deben ejecutarse en la misma PC para que funcione la configuración predeterminada. Si están en equipos distintos, cambia `target` en `proxy.conf.json` por la dirección del backend y reinicia `npm start`.

El proxy solo funciona con el servidor de desarrollo. Para publicar la aplicación compilada, configura el servidor web para reenviar `/api` al backend.

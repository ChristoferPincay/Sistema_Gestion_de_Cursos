# Guía de ejecución: gestión de cursos

Esta guía sirve para instalar y ejecutar el frontend Angular y la API ASP.NET Core en **cualquier PC con Windows**. Descomprime `GestionCursos-integrado.zip` en la carpeta que prefieras; no hay rutas de usuario fijas.

## Qué incluye el paquete

```text
GestionCursos/
├─ backend/    API ASP.NET Core 10
├─ frontend/   Angular 21 conectado a la API
└─ GUIA_INTEGRACION.md
```

El frontend consulta `/api/curso` desde el navegador. Mientras se usa `npm start`, el proxy de Angular reenvía esas solicitudes al backend en `http://127.0.0.1:5226`. Así, ambos programas pueden ejecutarse en la PC de cada usuario sin configurar CORS ni escribir su nombre de usuario en el código. [Documentación del proxy de Angular](https://angular.dev/tools/cli/serve#proxying-to-a-backend-server).

## Requisitos

- SDK de .NET 10. Compruébalo con `dotnet --list-sdks`.
- Node.js compatible con Angular 21: versiones 20.19 o posteriores de la rama 20, 22.12 o posteriores de la rama 22, o la rama 24. Compruébalo con `node --version` y `npm --version`. [Compatibilidad oficial](https://angular.dev/reference/versions).
- Conexión a Internet durante `npm ci` y la primera restauración de paquetes .NET.

No necesitas instalar Angular CLI de forma global: `npm start` usa la dependencia incluida en el proyecto.

## Paso 1. Iniciar el backend

Abre PowerShell en la carpeta `GestionCursos` descomprimida y ejecuta:

```powershell
cd .\backend
dotnet run --launch-profile http
```

Espera el mensaje `Now listening on: http://localhost:5226`. Mantén esta ventana abierta. Comprueba la API en <http://localhost:5226/api/curso> o abre Swagger en <http://localhost:5226/swagger/index.html>. La dirección `http://localhost:5226/` devuelve 404 porque no es una ruta de la aplicación.

## Paso 2. Iniciar el frontend

Abre **otra** ventana de PowerShell en la carpeta `GestionCursos` y ejecuta:

```powershell
cd .\frontend
npm ci
npm start
```

Abre <http://localhost:4200/>. La lista debe mostrar los cursos que devuelve la API. Puedes agregar un curso, cambiar su estado y eliminarlo; las acciones se envían al backend antes de actualizar la pantalla.

Si PowerShell bloquea `npm.ps1`, usa `npm.cmd ci` y `npm.cmd start` en lugar de los dos comandos `npm` anteriores.

## Comprobar la conexión

1. Abre <http://localhost:5226/api/curso>: confirma que el backend devuelve JSON.
2. Abre <http://localhost:4200/api/curso>: confirma que el proxy devuelve el mismo JSON.
3. Abre <http://localhost:4200/> y agrega un curso. Debe aparecer también al actualizar la URL de la API del paso 1.

La API guarda los datos **solo en memoria**. Al reiniciarla, se recuperan los cursos de ejemplo y se pierden los cambios de esa ejecución.

## Si no conecta

| Síntoma | Qué revisar |
| --- | --- |
| `dotnet` no reconoce el proyecto | Ejecuta el comando dentro de `backend`, donde está `ApiGestioncursos.csproj`. |
| Angular muestra «No se pudo cargar la lista» | Inicia el backend y comprueba `http://localhost:5226/api/curso`. |
| La API funciona, pero `http://localhost:4200/api/curso` falla | Confirma que `frontend/proxy.conf.json` apunta al puerto 5226 y reinicia `npm start`. |
| Puerto 4200 ocupado | Inicia Angular con `npm start -- --port 4300` y abre `http://localhost:4300/`. |
| Puerto 5226 ocupado | Libera ese puerto o cambia el puerto tanto en `backend/Properties/launchSettings.json` como en `frontend/proxy.conf.json`; reinicia ambos programas. |

## Si frontend y backend están en PC distintas

La configuración inicial supone que ambos corren en la **misma PC**. En equipos distintos, `localhost` del proxy apunta a la PC del frontend. En ese caso:

1. En la PC del backend, inicia la API con `dotnet run --launch-profile http -- --urls http://0.0.0.0:5226` desde `backend`.
2. En la PC del frontend, cambia `target` en `frontend/proxy.conf.json` a `http://IP_DEL_BACKEND:5226` y reinicia `npm start`.
3. Permite el puerto TCP 5226 en el firewall del backend solo para la red de confianza. La API de ejemplo no tiene autenticación.

El proxy de `npm start` es para **desarrollo**. Si publicas el frontend compilado con `npm run build`, configura el servidor que sirve Angular para reenviar `/api` al backend; el archivo `proxy.conf.json` no se usa en esa publicación.

## Detener

Pulsa **Ctrl+C** en cada una de las dos ventanas de PowerShell.

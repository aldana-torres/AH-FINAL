# Eventos Musicales

Aplicación web para consultar eventos musicales y administrar la información de eventos, organizadores y usuarios. El proyecto está desarrollado con un frontend en React y un backend que expone una API REST.

## Tecnologías

- **Frontend:** React, Vite y React Router.
- **Backend:** Node.js y Express.
- **Base de datos:** MongoDB.
- **Autenticación:** JSON Web Token (JWT).
- **Control de acceso:** middleware de autenticación y autorización por rol.

## Funcionalidades

### FrontOffice
- Visualización de eventos musicales.
- Consulta de información de eventos y organizadores.
- Registro e inicio de sesión de usuarios.

### BackOffice
- Acceso a las secciones de administración según el rol.
- Gestión de eventos: crear, consultar, modificar y eliminar.
- Gestión de organizadores: crear, consultar, modificar y eliminar.
- Gestión de usuarios: consultar, modificar y eliminar usuarios desde la administración.
- Protección de operaciones administrativas mediante JWT y validación del rol.

## Estructura general

El proyecto separa el frontend del backend:

- `frontend/`: aplicación React, páginas, componentes, contexto de autenticación y servicios para consumir la API.
- `api/routes/`: rutas de la API REST.
- `api/controller/`: controladores que reciben las solicitudes y responden al cliente.
- `services/`: lógica de acceso y operaciones sobre los datos.
- `middlewares/`: autenticación y autorización.
- `src/`: configuración de Express, conexión a MongoDB y arranque del servidor.
- `schemas/` o archivos de validación correspondientes: validaciones de datos del proyecto.

## Ejecución local

### Requisitos
- Node.js y npm.
- Una instancia de MongoDB accesible.

### Backend

Desde la carpeta raíz del repositorio:

```bash
npm install
```

Crear un archivo `.env` en la raíz con las variables necesarias:

```env
MONGO_URI=tu_uri_de_mongodb
JWT_SECRET=tu_clave_secreta
```

Iniciar el servidor en modo desarrollo:

```bash
npm run dev
```

### Frontend

Desde otra terminal:

```bash
cd frontend
npm install
```

Crear `frontend/.env` con la URL de la API local:

```env
VITE_API_URL=http://localhost:3333
```

Iniciar Vite:

```bash
npm run dev
```

Abrir la URL local que informa Vite en la terminal.

## Aplicación publicada

- **Frontend:** https://ah-final-phi.vercel.app/
- **Backend:** https://ah-final-api.onrender.com/
- **Repositorio:** https://github.com/aldana-torres/AH-FINAL

## Seguridad

Las variables de entorno contienen datos de conexión y claves privadas. No deben subirse al repositorio ni compartirse públicamente. En producción, las variables se configuran desde los paneles de Vercel y Render.

## Nota

El servicio gratuito del backend puede entrar en reposo por inactividad. Por eso, la primera solicitud después de un período sin uso puede tardar en responder.

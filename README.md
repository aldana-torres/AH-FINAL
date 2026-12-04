# Eventos Musicales

## Descripción del proyecto

Eventos Musicales es una aplicación web que permite consultar y gestionar eventos musicales y sus organizadores.

El proyecto fue desarrollado como trabajo práctico del Parcial 2 de la materia Aplicaciones Híbridas, utilizando una arquitectura Full Stack que separa el frontend del backend.

La aplicación cuenta con dos tipos de acceso: usuarios y administradores. Los usuarios pueden registrarse e iniciar sesión, mientras que los administradores disponen de herramientas para gestionar eventos, organizadores y usuarios.

## Tecnologías utilizadas

### Backend
- Node.js
- Express
- MongoDB
- JSON Web Tokens (JWT)
- bcryptjs

### Frontend
- React
- React Router DOM
- Vite
- JavaScript
- CSS

## Estructura del proyecto

```text
Parcial2-AH/
├── api/
├── controllers/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── services/
│   ├── package.json
│   └── ...
├── middlewares/
├── page/
├── public/
├── routes/
├── services/
├── src/
├── views/
├── .env
├── package.json
└── README.md
```

## Requisitos previos

Para ejecutar el proyecto localmente se necesita:

- Node.js y npm.
- MongoDB local o una cuenta de MongoDB Atlas.
- Visual Studio Code u otro editor de código.
- Un navegador web.

## Instalación y configuración

### 1. Descargar el proyecto

Clonar el repositorio o descargarlo desde GitHub y abrir la carpeta `Parcial2-AH` en Visual Studio Code.

### 2. Instalar las dependencias del backend

Desde una terminal ubicada en la carpeta principal:

```bash
npm install
```

### 3. Configurar las variables de entorno del backend

Crear un archivo `.env` en la carpeta principal y configurar las siguientes variables:

```env
PORT=3333
JWT_SECRET=tu_clave_secreta
MONGO_URI=tu_uri_de_mongodb
```

Reemplazar los valores de ejemplo por los correspondientes a la configuración local de MongoDB.

No compartir el archivo `.env` ni subirlo al repositorio, ya que contiene información sensible.

### 4. Iniciar el backend

Desde la carpeta principal:

```bash
npm run dev
```

El servidor se ejecutará localmente en:

```text
http://localhost:3333
```

### 5. Instalar las dependencias del frontend

Abrir una segunda terminal y ubicarse dentro de la carpeta `frontend`:

```bash
cd frontend
npm install
```

### 6. Configurar el frontend

Crear un archivo `.env` dentro de la carpeta `frontend` con la siguiente variable:

```env
VITE_API_URL=http://localhost:3333
```

Esta variable indica la dirección del backend que utilizará el frontend.

### 7. Iniciar el frontend

Desde la carpeta `frontend`:

```bash
npm run dev
```

Vite mostrará la dirección local para acceder a la aplicación, normalmente:

```text
http://localhost:5173
```

## Base de datos

El proyecto utiliza MongoDB con una base de datos llamada `AH20232CP1`.

Las colecciones principales son:

- **Users:** almacena los usuarios registrados y sus roles.
- **Events:** almacena los eventos musicales.
- **Organizers:** almacena los organizadores de eventos.

La conexión se realiza mediante MongoDB y la URI se configura a través de la variable de entorno `MONGO_URI`.

## Funcionalidades principales

- Registro e inicio de sesión de usuarios.
- Autenticación mediante JSON Web Tokens (JWT).
- Almacenamiento seguro de contraseñas mediante hashing con bcrypt.
- Gestión de sesiones y perfiles de usuario.
- Control de acceso según el rol del usuario.
- Consulta de eventos musicales.
- Creación, edición y eliminación de eventos.
- Consulta y gestión de organizadores.
- Creación, edición y eliminación de organizadores.
- Gestión de usuarios desde el panel de administración.
- Validación de datos en frontend y backend.
- Protección de rutas y operaciones administrativas mediante middleware de autenticación y autorización.

## Aplicación publicada

El proyecto se encuentra desplegado y disponible para su acceso desde internet.

- **Frontend:** https://ah-final-phi.vercel.app
- **Backend:** https://ah-final-api.onrender.com

El frontend está alojado en Vercel y el backend en Render. La base de datos se encuentra alojada en MongoDB Atlas.

## Autoras

**Aldana Torres y Micaela Valente**

Proyecto académico desarrollado para la materia Aplicaciones Híbridas – Parcial 2.
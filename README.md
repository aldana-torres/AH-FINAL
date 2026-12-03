# Eventos Musicales

## Descripción del proyecto

Eventos Musicales es una aplicación web que permite consultar y gestionar eventos musicales y sus organizadores.

El proyecto fue desarrollado como trabajo práctico del Parcial 2 de la materia Aplicaciones Híbridas.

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

Para ejecutar el proyecto se necesita:

- Node.js y npm.
- MongoDB instalado y en funcionamiento.
- Visual Studio Code u otro editor de código.

## Instalación y configuración

### 1. Clonar o descargar el proyecto

Abrir la carpeta `Parcial2-AH` en Visual Studio Code.

### 2. Instalar dependencias del backend

Desde la terminal, ubicada en la carpeta principal:

```bash
npm install
```

### 3. Configurar las variables de entorno

Crear o completar el archivo `.env` en la carpeta principal:

```env
JWT_SECRET=tu_clave_secreta
```

### 4. Iniciar el backend

Desde la carpeta principal:

```bash
npm run dev
```

El servidor se ejecuta en el puerto 3333.

### 5. Instalar dependencias del frontend

Abrir una segunda terminal y ubicarse dentro de la carpeta `frontend`:

```bash
cd frontend
npm install
```

### 6. Iniciar el frontend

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

Colecciones principales:

- Users: usuarios registrados.
- Events: eventos musicales.
- Organizers: organizadores de eventos.

La conexión se realiza mediante MongoDB.

## Funcionalidades principales

- Registro e inicio de sesión de usuarios.
- Autenticación mediante JWT.
- Contraseñas almacenadas de forma encriptada.
- Consulta y gestión de eventos musicales.
- Creación, edición y eliminación de eventos.
- Consulta y gestión de organizadores.
- Creación, edición y eliminación de organizadores.
- Validación de datos en frontend y backend.
- Protección de rutas mediante autenticación.

## Autora

Torres Aldana y Valente Micaela.
Proyecto académico desarrollado para la materia Aplicaciones Híbridas – Parcial 2.
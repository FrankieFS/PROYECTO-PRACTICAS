# Proyecto: Contador de Horas de Practicas Preprofesionales

## Descripción:
Este proyecto consiste en crear una pagina web que nos permita llevar un conteo de las horas
las cuales uno ha desarrollado o completado, tanto para vinculación como para practicas preprofesionales.
Dado que los estudiantes debemos realizar horas de vinculación o de las práticas preprofesionales, debemos realizar un seguimiento y registro de dicha información en hojas de calculo o usar algun método para registrar lo que hacemos de manera que podamos hacer una entrega a secretaria donde validamos que hemos completado nuestras horas

- Esto resuelve el problema de no perder información en caso de no recordar donde ha sido archivada
- Evitar la duplicación de Hojas de manera que uno puede llevar un Dashboard con registro por fechas
- Evitar la confusión del estudiante al hacer un conteo manual al llevar las horas, el sistema automatizado
de la página cuenta en tiempo real las horas realizadas, pendientes y por aprobar

Para esto se hará uso de tecnologías como:
- Servicios de API's
- Lenguajes de promgramación en HTML, JS, CSS y una estructura de carpetas para tener una mejor presentación.
- Conexión a base de datos para el registro de datos tanto para usuarios, supervisores y administradores.
- como herramientas adicionales un contenedor en Docker.

El alcanze de este proyecto aun se encuentra en un LocalHost.


## 🔌 Listado de Endpoints

### Endpoints de Usuarios
| Método |        Endpoint       |         Descripción        |
|--------|-----------------------|----------------------------|
| POST   | `/usuarios`           | Registrar un nuevo usuario |
| GET    | `/usuarios`           | Listar todos los usuarios  |
| GET    | `/usuarios/{id}`      | Obtener usuario por ID     |
| PUT    | `/usuarios/{id}`      | Actualizar usuario         |
| DELETE | `/usuarios/{id}`      | Eliminar usuario           |
| POST   | `/usuarios/login`     | Autenticación de usuario   | (Aun en desarrollo)

### Endpoints de Supervisores
| Método |        Endpoint          |        Descripción         |
|--------|--------------------------|----------------------------|
| POST   | `/supervisores`          | Registrar nuevo supervisor |
| GET    | `/supervisores`          | Listar supervisores        |
| GET    | `/supervisores/{id}`     | Obtener supervisor por ID  |
| PUT    | `/supervisores/{id}`     | Actualizar supervisor      |


### Estructura del proyecto:

```text
PROYECTO PRACTICAS/
│
├── 📂 frontend/                  # Interfaz de usuario (React + Vite)
│   ├── 📂 public/                # Archivos estáticos públicos (imágenes, iconos)
│   ├── 📂 src/                   # Código fuente de React
│   │   ├── 📂 Paginas/           # Vistas principales de la aplicación
│   │   │   ├── ⚛️ Inicio.jsx
│   │   │   ├── ⚛️ Alumnos.jsx
│   │   │   ├── ⚛️ Resumen.jsx
│   │   │   └── ⚛️ Detalle.jsx
│   │   ├── 🎨 styles.css         # Estilos globales de la aplicación
│   │   ├── ⚛️ App.jsx            # Configuración de rutas
│   │   └── ⚛️ main.jsx           # Punto de entrada de React
│   ├── 📄 index.html             # HTML base de React
│   ├── 📄 package.json           # Dependencias del frontend (axios, react-router, etc.)
│   └── 📄 vite.config.js         # Configuración de Vite
│
├── 📂 src/                       # Código fuente del Backend (Node.js + Express)
│   ├── 📂 config/                # Configuración de base de datos (Prisma)
│   │   └── ⚙️ prisma.js
│   │
│   ├── 📂 controllers/           # Controladores (manejo de req/res)
│   │   ├── ⚙️ supervisor.controller.js
│   │   └── ⚙️ usuario.controller.js
│   │
│   ├── 📂 repos/                 # Consultas a la base de datos
│   │   ├── 🗄️ supervisor.repo.js
│   │   └── 🗄️ usuario.repo.js
│   │
│   ├── 📂 routes/                # Definición de rutas de la API
│   │   ├── 🌿 supervisor.route.js
│   │   └── 🌿 usuario.route.js
│   │
│   ├── 📂 services/              # Lógica de negocio
│   │   ├── ⚠️ supervisor.service.js
│   │   └── ⚠️ usuario.service.js
│   │
│   └── 📂 generated/             # Cliente de Prisma generado
│
├── 📂 node_modules/              # Dependencias del Backend (ignorado en Git)
├── 📄 .env                       # Variables de entorno (ignorado en Git)
├── 📄 .gitignore                 # Archivos y carpetas ignorados por Git
├── 📄 app.js                     # Archivo principal / Punto de entrada del servidor Express
├── 📄 package.json               # Configuración y dependencias del Backend
├── 📄 package-lock.json          # Historial exacto de dependencias
├── 📄 prisma7.config.ts          # Configuración de Prisma
└── 📄 README.md                  # Documentación del proyecto
```

## 🚀 Cómo ejecutar el proyecto localmente
1. Clonar el repositorio.
2. Instalar dependencias del Backend: `npm install` (en la raíz).
3. Instalar dependencias del Frontend: `cd frontend` y luego `npm install`.
4. Levantar el Backend: `npm run dev` (en la raíz).
5. Levantar el Frontend: `npm run dev` (dentro de la carpeta `frontend`).


Tecnologías que fueron usadas para este proyecto: 
Node.js, Express, PostgreSQL con DBeaber, Prisma ORM, React, Vite, CSS puro, Docker para contenerización, Git y GitHub para control de versiones, Visual Studio Code como IDE y Postman para pruebas de API.
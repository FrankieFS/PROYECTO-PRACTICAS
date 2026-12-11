# Proyecto: Contador de Horas de Practicas Preprofesionales

## Descripción:
Este proyecto consiste en crear una pagina web que nos permita llevar un conteo de las horas
las cuales uno ha desarrollado o completado para prácticas preprofesionales.
Dado que los estudiantes debemos realizar horas de prácticas preprofesionales, debemos realizar un seguimiento y registro de dicha información en hojas de calculo o usar algun método para registrar lo que hacemos de manera que podamos hacer una entrega a secretaria donde validamos que hemos completado nuestras horas

- Esto resuelve el problema de no perder información en caso de no recordar donde ha sido archivada
- Evitar la duplicación de Hojas de manera que uno puede llevar un Dashboard con registro por fechas
- Evitar la confusión del estudiante al hacer un conteo manual al llevar las horas, el sistema automatizado
de la página cuenta en tiempo real las horas realizadas, pendientes y por aprobar

Para esto se hará uso de tecnologías como:
- Servicios de API's
- Lenguajes de promgramación en HTML, JS, CSS y una estructura de carpetas para tener una mejor presentación.
- Conexión a base de datos para el registro de datos de usuarios (alumnos) y supervisores.
- como herramientas adicionales un contenedor en Docker.

El alcanze de este proyecto aun se encuentra en un LocalHost.


## 🔌 Listado de Endpoints

### Endpoints de Autenticación
| Método |      Endpoint     |                          Descripción                                   |
|--------|-------------------|------------------------------------------------------------------------|
| POST   | `/api/auth/login` | Iniciar sesión para alumnos y supervisores (validación con `bcryptjs`) |

### Endpoints de Usuarios
| Método |        Endpoint           |                    Descripción                     |
|--------|---------------------------|----------------------------------------------------|
| POST   | `/api/usuarios`           | Registrar un nuevo usuario (alumno)                |
| GET    | `/api/usuarios`           | Listar todos los usuarios con resumen de registros |
| GET    | `/api/usuarios/{id}`      | Obtener usuario por ID                             |
| PUT    | `/api/usuarios/{id}`      | Actualizar perfil y/o contraseña del usuario       |
| PATCH  | `/api/usuarios/{id}/meta` | Actualizar la meta de horas del usuario            |
| DELETE | `/api/usuarios/{id}`      | Eliminar usuario                                   |

### Endpoints de Supervisores
| Método |          Endpoint            |                   Descripción                   |
|--------|------------------------------|-------------------------------------------------|
| POST   |    `/api/supervisores`       | Registrar nuevo supervisor                      |
| GET    |    `/api/supervisores`       | Listar supervisores                             |
| GET    |    `/api/supervisores/{id}`  | Obtener supervisor por ID                       |
| PUT    |    `/api/supervisores/{id}`  | Actualizar perfil y/o contraseña del supervisor |
| DELETE |    `/api/supervisores/{id}`  | Eliminar supervisor                             |

### Endpoints de Registro de Horas
| Método |              Endpoint                |                    Descripción                     |
|--------|--------------------------------------|----------------------------------------------------|
| POST   | `/api/registros`                     | Registrar horas de actividad (con evidencia)       |
| GET    | `/api/registros/usuario/{usuarioId}` | Listar registros de horas de un estudiante         |
| PATCH  | `/api/registros/{id}/estado`         | Aprobar o desaprobar (con observación) un registro |
| DELETE | `/api/registros/{id}`                | Eliminar un registro no aprobado                   |

### Archivos Estáticos
| Método |       Endpoint       |                   Descripción                    |
|--------|----------------------|--------------------------------------------------|
| GET    | `/uploads/{archivo}` | Servir imágenes de evidencia fotográfica subidas |


### Estructura del proyecto:

```text
PROYECTO PRACTICAS/
│
├── 📂 db/                              # Script SQL para crear las 3 tablas en PostgreSQL (DBeaver)
│   └── 📄 usuarios.sql
│
├── 📂 prisma/                          # Esquema de base de datos Prisma ORM
│   └── 📄 schema.prisma
│
├── 📂 uploads/                         # Imágenes de evidencia fotográfica subidas (Multer)
│
├── 📂 frontend/                        # Interfaz de usuario (React + Vite + Material UI)
│   ├── 📂 public/                      # Archivos estáticos públicos
│   │   └── 📄 favicon.svg
│   ├── 📂 src/                         # Código fuente de React
│   │   ├── 📂 Componentes/             # Componentes reutilizables de la interfaz
│   │   │   ├── ⚛️ Layout.jsx
│   │   │   ├── ⚛️ MetaHorasCard.jsx
│   │   │   ├── ⚛️ NotificacionProvider.jsx
│   │   │   ├── ⚛️ TarjetaEstudiante.jsx
│   │   │   ├── ⚛️ TarjetaRegistro.jsx
│   │   │   └── ⚛️ VisorRegistroSupervisor.jsx
│   │   ├── 📂 Paginas/                 # Vistas principales de la aplicación
│   │   │   ├── 📂 Supervisor/          # Vistas exclusivas del rol Supervisor
│   │   │   │   └── ⚛️ Inicio.jsx
│   │   │   ├── ⚛️ Dashboard.jsx
│   │   │   ├── ⚛️ Inicio.jsx
│   │   │   ├── ⚛️ Login.jsx
│   │   │   ├── ⚛️ Perfil.jsx
│   │   │   ├── ⚛️ Registro.jsx
│   │   │   ├── ⚛️ RegistroHoras.jsx
│   │   │   └── ⚛️ Resumen.jsx
│   │   ├── 📂 services/                # Cliente HTTP centralizado (Axios)
│   │   │   └── ⚙️ api.js
│   │   ├── 📂 utils/                   # Utilidades del frontend (PDF, sesión, notificaciones, estados)
│   │   │   ├── 🔧 estadoRegistro.js
│   │   │   ├── 🔧 generarPdfRegistro.js
│   │   │   ├── 🔧 notificacion.js
│   │   │   └── 🔧 sesion.js
│   │   ├── 🎨 styles.css               # Variables globales y estilos base
│   │   ├── ⚛️ App.jsx                  # Configuración de rutas públicas y privadas
│   │   └── ⚛️ main.jsx                 # Punto de entrada y tema MUI
│   ├── 📄 eslint.config.js             # Configuración de ESLint
│   ├── 📄 index.html                   # HTML base de React
│   ├── 📄 package.json                 # Dependencias del frontend (MUI, axios, jsPDF, etc.)
│   └── 📄 vite.config.js               # Configuración de Vite
│
├── 📂 src/                             # Código fuente del Backend (Node.js + Express)
│   ├── 📂 config/                      # Configuración de Prisma y carga de imágenes
│   │   ├── ⚙️ prisma.js
│   │   └── ⚙️ upload.js
│   │
│   ├── 📂 controllers/                 # Controladores (manejo de req/res)
│   │   ├── ⚙️ auth.controller.js
│   │   ├── ⚙️ registroHoras.controller.js
│   │   ├── ⚙️ supervisor.controller.js
│   │   └── ⚙️ usuario.controller.js
│   │
│   ├── 📂 repos/                       # Consultas a la base de datos (Prisma)
│   │   ├── 🗄️ registroHoras.repo.js
│   │   ├── 🗄️ supervisor.repo.js
│   │   └── 🗄️ usuario.repo.js
│   │
│   ├── 📂 routes/                      # Definición de rutas de la API
│   │   ├── 🌿 auth.route.js
│   │   ├── 🌿 registroHoras.route.js
│   │   ├── 🌿 supervisor.route.js
│   │   └── 🌿 usuario.route.js
│   │
│   ├── 📂 services/                    # Lógica de negocio
│   │   ├── ⚠️ registroHoras.service.js
│   │   ├── ⚠️ supervisor.service.js
│   │   └── ⚠️ usuario.service.js
│   │
│   ├── 📂 utils/                       # Utilidades del backend (encriptación y validaciones)
│   │   ├── 🔧 password.js
│   │   └── 🔧 validaciones.js
│   │
│   └── 📂 generated/                   # Cliente de Prisma generado
│
├── 📂 node_modules/                    # Dependencias del Backend (ignorado en Git)
├── 📄 .env                             # Variables de entorno (ignorado en Git)
├── 📄 .gitignore                       # Archivos y carpetas ignorados por Git
├── 📄 app.js                           # Archivo principal / Punto de entrada del servidor Express
├── 📄 package.json                     # Configuración y dependencias del Backend
├── 📄 package-lock.json                # Historial exacto de dependencias
├── 📄 prisma7.config.ts                # Configuración de Prisma
└── 📄 README.md                        # Documentación del proyecto
```

## 🚀 Cómo ejecutar el proyecto localmente
1. Clonar el repositorio y encender el contenedor Docker con PostgreSQL.
2. Instalar dependencias del Backend: `npm install` (en la raíz).
3. Sincronizar las tablas en PostgreSQL: `npx prisma db push --config prisma7.config.ts` (o ejecutar `db/usuarios.sql` en DBeaver).
4. Instalar dependencias del Frontend: `cd frontend` y luego `npm install`.
5. Levantar el Backend: `npm run dev` (en la raíz).
6. Levantar el Frontend: `npm run dev` (dentro de la carpeta `frontend`).


Tecnologías que fueron usadas para este proyecto:
Node.js, Express, PostgreSQL con DBeaver, Prisma ORM, bcryptjs, Multer, React, Vite, Material UI (`@mui/material` y `@mui/icons-material`), jsPDF, CSS, Docker para contenerización, Git y GitHub para control de versiones, Visual Studio Code como IDE y Postman para pruebas de API.
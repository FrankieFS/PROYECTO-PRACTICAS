-- ============================================================================
-- Script SQL para PostgreSQL (DBeaver)
-- Proyecto: Sistema de Gestión de Horas de Prácticas Preprofesionales
-- Este script me permite crear las 3 tablas del sistema con la misma
-- estructura, restricciones y relaciones que definí en prisma/schema.prisma.
-- ============================================================================

-- 1. Tabla de Usuarios (Alumnos)
-- Aquí guardo los datos personales, la clave encriptada y la meta de horas de cada alumno.
CREATE TABLE IF NOT EXISTS "usuario" (
    "id" SERIAL PRIMARY KEY,
    "nombre" VARCHAR(70),
    "apellido" VARCHAR(70),
    "correo" VARCHAR(100) UNIQUE,
    "fecha_nacimiento" DATE,
    "clave" VARCHAR(255),
    "meta_horas" INTEGER NOT NULL DEFAULT 240
);

-- 2. Tabla de Supervisores
-- Aquí guardo los datos y la clave encriptada de los supervisores encargados de validar las horas.
CREATE TABLE IF NOT EXISTS "supervisor" (
    "id" SERIAL PRIMARY KEY,
    "nombre" VARCHAR(70),
    "apellido" VARCHAR(70),
    "correo" VARCHAR(100) UNIQUE,
    "fecha_nacimiento" DATE,
    "clave" VARCHAR(255)
);

-- 3. Tabla de Registro de Horas
-- Aquí guardo cada actividad registrada por un alumno, su evidencia visual, su estado
-- (Pendiente, Aprobado o Rechazado), la observación del supervisor y las llaves foráneas.
CREATE TABLE IF NOT EXISTS "registroHoras" (
    "id" SERIAL PRIMARY KEY,
    "fecha" DATE NOT NULL,
    "horas" INTEGER NOT NULL,
    "descripcion" TEXT NOT NULL,
    "evidenciaUrl" VARCHAR(255),
    "evidenciaNombre" VARCHAR(255),
    "evidenciaTipo" VARCHAR(100),
    "estado" VARCHAR(50) NOT NULL DEFAULT 'Pendiente',
    "observacion" TEXT,
    "creadoEn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    -- Relación con usuario: si se elimina un alumno, se eliminan sus registros (CASCADE)
    "usuarioId" INTEGER NOT NULL,
    CONSTRAINT "registroHoras_usuarioId_fkey"
        FOREIGN KEY ("usuarioId")
        REFERENCES "usuario"("id")
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    -- Relación opcional con supervisor: si se elimina un supervisor, el registro se conserva (SET NULL)
    "supervisorId" INTEGER,
    CONSTRAINT "registroHoras_supervisorId_fkey"
        FOREIGN KEY ("supervisorId")
        REFERENCES "supervisor"("id")
        ON DELETE SET NULL
        ON UPDATE CASCADE
);

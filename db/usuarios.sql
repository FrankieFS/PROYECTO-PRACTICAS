CREATE TABLE usuario (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nombre VARCHAR(70),
    apellido VARCHAR(70),
    correo VARCHAR(100),
    fecha_nacimiento DATE
)


CREATE TABLE supervisor (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nombre VARCHAR(70),
    apellido VARCHAR(70),
    correo VARCHAR(100),
    fecha_nacimiento DATE
)
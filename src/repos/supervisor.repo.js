import prisma from '../config/prisma.js';
import { encriptarClave } from '../utils/password.js';
import { parseId, parsearFecha, limpiarTexto } from '../utils/validaciones.js';

// Aquí consulto todos los supervisores sin exponer sus claves
export async function ObtenerSupervisores() {
  return await prisma.supervisor.findMany({
    orderBy: { id: 'asc' },
    select: { id: true, nombre: true, apellido: true, correo: true, fecha_nacimiento: true }
  });
}

// Aquí consulto un único supervisor por su ID en mi tabla supervisor sin exponer su clave
export async function ObtenerSupervisorPorId(id) {
  const supervisor = await prisma.supervisor.findUnique({ where: { id: parseId(id) } });
  if (!supervisor) return null;
  const { clave: _, ...supervisorSinClave } = supervisor;
  return supervisorSinClave;
}

// Este bloque me ayuda a insertar un nuevo supervisor en PostgreSQL encriptando su clave
export async function CrearSupervisor(supervisor) {
  const supervisorCreado = await prisma.supervisor.create({
    data: {
      nombre: limpiarTexto(supervisor.nombre),
      apellido: limpiarTexto(supervisor.apellido),
      correo: limpiarTexto(supervisor.correo),
      fecha_nacimiento: parsearFecha(supervisor.fecha_nacimiento),
      clave: await encriptarClave(supervisor.clave ?? supervisor.password)
    }
  });

  const { clave: _, ...supervisorSinClave } = supervisorCreado;
  return supervisorSinClave;
}

// Aquí actualizo los datos personales de un supervisor en mi base de datos (encriptando la clave solo si se ingresa una nueva)
export async function ActualizarSupervisor(id, supervisor) {
  const dataActualizada = {
    nombre: limpiarTexto(supervisor.nombre),
    apellido: limpiarTexto(supervisor.apellido),
    correo: limpiarTexto(supervisor.correo)
  };

  if (supervisor.fecha_nacimiento !== undefined) {
    dataActualizada.fecha_nacimiento = parsearFecha(supervisor.fecha_nacimiento);
  }

  const claveNueva = supervisor.clave ?? supervisor.password;
  if (typeof claveNueva === 'string' && claveNueva.trim()) {
    dataActualizada.clave = await encriptarClave(claveNueva);
  }

  const supervisorActualizado = await prisma.supervisor.update({
    where: { id: parseId(id) },
    data: dataActualizada
  });
  const { clave: _, ...supervisorSinClave } = supervisorActualizado;
  return supervisorSinClave;
}

// Con esta función elimino un supervisor de mi tabla supervisor según su ID
export async function EliminarSupervisor(id) {
  const { count } = await prisma.supervisor.deleteMany({ where: { id: parseId(id) } });
  return count > 0;
}

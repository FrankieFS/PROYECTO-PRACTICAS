import prisma from '../config/prisma.js';
import { parseId } from '../utils/validaciones.js';

// Este bloque me ayuda a guardar un nuevo registro de horas (y su evidencia fotográfica) asociado a un alumno en mi base de datos
export async function CrearRegistroHoras(datos) {
  return await prisma.registroHoras.create({
    data: {
      fecha: new Date(datos.fecha),
      horas: parseInt(datos.horas),
      descripcion: datos.descripcion,
      evidenciaUrl: datos.evidenciaUrl || null,
      evidenciaNombre: datos.evidenciaNombre || null,
      evidenciaTipo: datos.evidenciaTipo || null,
      usuarioId: parseId(datos.usuarioId)
    }
  });
}

// Aquí consulto todos los registros de horas de un alumno ordenados del más reciente al más antiguo
export async function ObtenerRegistrosPorUsuario(usuarioId) {
  return await prisma.registroHoras.findMany({
    where: { usuarioId: parseId(usuarioId) },
    orderBy: { fecha: 'desc' }
  });
}

// Con esta función busco un registro puntual por su ID para verificar su existencia y estado
export async function ObtenerRegistroPorId(id) {
  const parsedId = parseId(id);
  if (!parsedId) return null;
  return await prisma.registroHoras.findUnique({ where: { id: parsedId } });
}

// Esta función me permite eliminar un registro de horas de mi tabla registroHoras por su ID
export async function EliminarRegistroHoras(id) {
  const parsedId = parseId(id);
  if (!parsedId) return false;
  const { count } = await prisma.registroHoras.deleteMany({ where: { id: parsedId } });
  return count > 0;
}

// Este bloque me ayuda a actualizar el estado de un registro (Aprobado o Rechazado), su observación y qué supervisor lo validó
export async function ActualizarEstadoRegistro(id, estado, supervisorId, observacion = null) {
  return await prisma.registroHoras.update({
    where: { id: parseId(id) },
    data: {
      estado,
      supervisorId: parseId(supervisorId),
      observacion: estado === 'Rechazado' ? (observacion || null) : null
    }
  });
}

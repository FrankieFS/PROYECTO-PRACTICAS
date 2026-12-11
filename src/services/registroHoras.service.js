import * as RegistroRepo from '../repos/registroHoras.repo.js';

// En este servicio conecto mis controladores de registro de horas con las consultas de Prisma
export async function CrearRegistro(datos) {
  return await RegistroRepo.CrearRegistroHoras(datos);
}

export async function ObtenerRegistros(usuarioId) {
  return await RegistroRepo.ObtenerRegistrosPorUsuario(usuarioId);
}

export async function ObtenerRegistroPorId(id) {
  return await RegistroRepo.ObtenerRegistroPorId(id);
}

export async function EliminarRegistro(id) {
  return await RegistroRepo.EliminarRegistroHoras(id);
}

export async function ActualizarEstado(id, estado, supervisorId, observacion = null) {
  return await RegistroRepo.ActualizarEstadoRegistro(id, estado, supervisorId, observacion);
}

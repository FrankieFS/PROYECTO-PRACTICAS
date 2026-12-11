import * as UsuarioRepo from '../repos/usuario.repo.js';

// En este servicio conecto mis controladores de usuario con la capa de repositorio de Prisma
export async function ObtenerUsuarios() {
  return await UsuarioRepo.ObtenerUsuarios();
}

export async function ObtenerUsuarioPorId(id) {
  return UsuarioRepo.ObtenerUsuarioPorId(id);
}

export async function CrearUsuario(usuario) {
  return UsuarioRepo.CrearUsuario(usuario);
}

export async function ActualizarUsuario(id, usuario) {
  return UsuarioRepo.ActualizarUsuario(id, usuario);
}

export async function ActualizarMetaHoras(id, metaHoras) {
  return UsuarioRepo.ActualizarMetaHoras(id, metaHoras);
}

export async function EliminarUsuario(id) {
  return UsuarioRepo.EliminarUsuario(id);
}

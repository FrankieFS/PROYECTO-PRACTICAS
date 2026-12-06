import * as RegistroRepo from '../repos/registroHoras.repo.js';

export async function CrearRegistro(datos) {
    return await RegistroRepo.CrearRegistroHoras(datos);
}

export async function ObtenerRegistros(usuarioId) {
    return await RegistroRepo.ObtenerRegistrosPorUsuario(usuarioId);
}
import prisma from '../config/prisma.js';

// Crear un nuevo registro de horas
export async function CrearRegistroHoras(datos) {
    return await prisma.registroHoras.create({
        data: {
            fecha: new Date(datos.fecha),
            horas: parseInt(datos.horas),
            descripcion: datos.descripcion,
            evidenciaUrl: datos.evidenciaUrl || null,
            usuarioId: parseInt(datos.usuarioId) // El ID del alumno
        }
    });
}

// Obtener todos los registros de un alumno específico
export async function ObtenerRegistrosPorUsuario(usuarioId) {
    return await prisma.registroHoras.findMany({
        where: { usuarioId: parseInt(usuarioId) },
        orderBy: { fecha: 'desc' }
    });
}
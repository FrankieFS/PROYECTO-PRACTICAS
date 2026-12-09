
import prisma from '../config/prisma.js';

function parseId(id) {
    const parsedId = Number(id);
    return Number.isInteger(parsedId) ? parsedId : null;
}


export async function ObtenerSupervisores() {
    const supervisores = await prisma.supervisor.findMany(
        {
            orderBy: { id: 'asc' }
        }
    );
    return supervisores;
}

export async function ObtenerSupervisorPorId(id) {
    const parsedId = parseId(id);
    const supervisores = await prisma.supervisor.findUnique(
        {
            where: { id: parsedId }
        }
    );
    return supervisores;
}

export async function CrearSupervisor(supervisor) {
    const supervisorCreado = await prisma.supervisor.create({
        data: {
            nombre: supervisor.nombre,
            apellido: supervisor.apellido,
            correo: supervisor.correo,
            fecha_nacimiento: new Date(supervisor.fecha_nacimiento),
            password: supervisor.password
        }
    });
    return supervisorCreado;
}

export async function ActualizarSupervisor(id, supervisor) {
    const parsedId = parseId(id);
    const supervisorActualizado = await prisma.supervisor.update({
        where: { id: parsedId },
        data: {
            nombre: supervisor.nombre,
            apellido: supervisor.apellido,
            correo: supervisor.correo,
            fecha_nacimiento: new Date(supervisor.fecha_nacimiento)
        }
    });
    return supervisorActualizado;
}

export async function EliminarSupervisor(id) {
    const parsedId = parseId(id);
    const { count } = await prisma.supervisor.deleteMany({
        where: { id: parsedId }
    });
    return count > 0;
}
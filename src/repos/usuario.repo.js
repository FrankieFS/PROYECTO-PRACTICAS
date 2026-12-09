
import prisma from '../config/prisma.js';

function parseId(id) {
    const parsedId = Number(id);
    return Number.isInteger(parsedId) ? parsedId : null;
}


export async function ObtenerUsuarios() {
    const usuarios = await prisma.usuario.findMany(
        {
            orderBy: { id: 'asc' }
        }
    );
    return usuarios;
}

export async function ObtenerUsuarioPorId(id) {
    const parsedId = parseId(id);
    const usuarios = await prisma.usuario.findUnique(
        {
            where: { id: parsedId }
        }
    );
    return usuarios;
}

export async function CrearUsuario(usuario) {
    const usuarioCreado = await prisma.usuario.create({
        data: {
            nombre: usuario.nombre,
            apellido: usuario.apellido,
            correo: usuario.correo,
            fecha_nacimiento: new Date(usuario.fecha_nacimiento),
            password: usuario.password
        }
    });
    return usuarioCreado;
}

export async function ActualizarUsuario(id, usuario) {
    const parsedId = parseId(id);
    const usuarioActualizado = await prisma.usuario.update({
        where: { id: parsedId },
        data: {
            nombre: usuario.nombre,
            apellido: usuario.apellido,
            correo: usuario.correo,
            fecha_nacimiento: new Date(usuario.fecha_nacimiento)
        }
    });
    return usuarioActualizado;
}

export async function EliminarUsuario(id) {
    const parsedId = parseId(id);
    const { count } = await prisma.usuario.deleteMany({
        where: { id: parsedId }
    });
    return count > 0;
}
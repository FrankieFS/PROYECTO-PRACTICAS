import prisma from '../config/prisma.js';
import { encriptarClave } from '../utils/password.js';
import { parseId, parsearFecha, limpiarTexto } from '../utils/validaciones.js';

// Aquí consulto todos los usuarios sin exponer sus claves, incluyendo el resumen de sus registros de horas
export async function ObtenerUsuarios() {
  return await prisma.usuario.findMany({
    orderBy: { id: 'asc' },
    select: {
      id: true,
      nombre: true,
      apellido: true,
      correo: true,
      fecha_nacimiento: true,
      meta_horas: true,
      registros: { select: { id: true, horas: true, estado: true } }
    }
  });
}

// Aquí consulto un único usuario por su ID en mi tabla usuario sin exponer su clave
export async function ObtenerUsuarioPorId(id) {
  const usuario = await prisma.usuario.findUnique({ where: { id: parseId(id) } });
  if (!usuario) return null;
  const { clave: _, ...usuarioSinClave } = usuario;
  return usuarioSinClave;
}

// Este bloque me ayuda a insertar un nuevo usuario en PostgreSQL encriptando su clave
export async function CrearUsuario(usuario) {
  const usuarioCreado = await prisma.usuario.create({
    data: {
      nombre: limpiarTexto(usuario.nombre),
      apellido: limpiarTexto(usuario.apellido),
      correo: limpiarTexto(usuario.correo),
      fecha_nacimiento: parsearFecha(usuario.fecha_nacimiento),
      clave: await encriptarClave(usuario.clave ?? usuario.password)
    }
  });

  const { clave: _, ...usuarioSinClave } = usuarioCreado;
  return usuarioSinClave;
}

// Aquí actualizo los datos personales de un usuario en mi base de datos (encriptando la clave solo si se ingresa una nueva)
export async function ActualizarUsuario(id, usuario) {
  const dataActualizada = {
    nombre: limpiarTexto(usuario.nombre),
    apellido: limpiarTexto(usuario.apellido),
    correo: limpiarTexto(usuario.correo)
  };

  if (usuario.fecha_nacimiento !== undefined) {
    dataActualizada.fecha_nacimiento = parsearFecha(usuario.fecha_nacimiento);
  }

  const claveNueva = usuario.clave ?? usuario.password;
  if (typeof claveNueva === 'string' && claveNueva.trim()) {
    dataActualizada.clave = await encriptarClave(claveNueva);
  }

  const usuarioActualizado = await prisma.usuario.update({
    where: { id: parseId(id) },
    data: dataActualizada
  });
  const { clave: _, ...usuarioSinClave } = usuarioActualizado;
  return usuarioSinClave;
}

// Este bloque me permite actualizar únicamente la meta de horas de un alumno en PostgreSQL
export async function ActualizarMetaHoras(id, metaHoras) {
  const usuarioActualizado = await prisma.usuario.update({
    where: { id: parseId(id) },
    data: { meta_horas: metaHoras }
  });

  const { clave: _, ...usuarioSinClave } = usuarioActualizado;
  return usuarioSinClave;
}

// Con esta función elimino un usuario de mi tabla usuario según su ID
export async function EliminarUsuario(id) {
  const { count } = await prisma.usuario.deleteMany({ where: { id: parseId(id) } });
  return count > 0;
}

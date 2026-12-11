import * as UsuarioService from '../services/usuario.service.js';
import { parseId, limpiarTexto } from '../utils/validaciones.js';

// Con este controlador devuelvo la lista completa de usuarios registrados en mi base de datos
export const ObtenerUsuarios = async (_req, res) => {
  res.json(await UsuarioService.ObtenerUsuarios());
};

// Aquí busco un usuario específico por su ID validando antes que sea un número válido
export const ObtenerUsuarioPorId = async (req, res) => {
  const parsedId = parseId(req.params.id);
  if (!parsedId) return res.status(400).send('El Id debe ser un número válido');

  const usuario = await UsuarioService.ObtenerUsuarioPorId(parsedId);
  if (!usuario) return res.status(404).send(`Usuario con id ${parsedId} no existe`);
  return res.json(usuario);
};

// Este bloque me ayuda a validar los datos del formulario y registrar un nuevo usuario en mi base de datos
export const CrearUsuario = async (req, res) => {
  try {
    const { nombre, apellido, correo, fecha_nacimiento, password, clave } = req.body;
    const correoLimpio = limpiarTexto(correo) || '';

    if (!nombre || !correoLimpio) {
      return res.status(400).json({ error: 'Nombre y correo son obligatorios' });
    }

    const usuarioCreado = await UsuarioService.CrearUsuario({
      nombre, apellido, correo: correoLimpio, fecha_nacimiento, clave: clave ?? password
    });
    return res.status(201).json({ message: 'Usuario creado', usuario: usuarioCreado });
  } catch (error) {
    console.error('ERROR AL CREAR USUARIO:', error);
    if (error?.code === 'P2002') {
      return res.status(409).json({ error: 'Ya existe un usuario registrado con ese correo' });
    }
    return res.status(500).json({ error: 'Error al crear el usuario' });
  }
};

// Aquí actualizo los datos del perfil de un usuario verificando existencia, campos obligatorios y correo único
export const ActualizarUsuario = async (req, res) => {
  try {
    const parsedId = parseId(req.params.id);
    if (!parsedId) return res.status(400).json({ error: 'El ID del usuario no es válido' });

    const { nombre, apellido, correo, fecha_nacimiento, password, clave } = req.body;
    const correoLimpio = limpiarTexto(correo) || '';
    if (!nombre || !correoLimpio) {
      return res.status(400).json({ error: 'Nombre y correo son obligatorios' });
    }

    const existe = await UsuarioService.ObtenerUsuarioPorId(parsedId);
    if (!existe) return res.status(404).json({ error: `Usuario con id ${parsedId} no existe` });

    const usuario = await UsuarioService.ActualizarUsuario(parsedId, {
      nombre, apellido, correo: correoLimpio, fecha_nacimiento, clave: clave ?? password
    });
    return res.json({ mensaje: 'Perfil actualizado correctamente', usuario });
  } catch (error) {
    console.error('ERROR AL ACTUALIZAR USUARIO:', error);
    if (error?.code === 'P2002') {
      return res.status(409).json({ error: 'Ese correo ya está registrado por otra cuenta' });
    }
    return res.status(500).json({ error: 'Error al actualizar el perfil del usuario' });
  }
};

// Este bloque me ayuda a validar y guardar la nueva meta de horas del estudiante en mi base de datos
export const ActualizarMetaHoras = async (req, res) => {
  try {
    const parsedId = parseId(req.params.id);
    const metaNumerica = Number(req.body.meta_horas);

    if (!parsedId) return res.status(400).json({ error: 'El ID del usuario no es válido' });
    if (!Number.isInteger(metaNumerica) || metaNumerica <= 0 || metaNumerica > 2000) {
      return res.status(400).json({ error: 'La meta de horas debe ser un número entero entre 1 y 2000' });
    }

    const existe = await UsuarioService.ObtenerUsuarioPorId(parsedId);
    if (!existe) return res.status(404).json({ error: `Usuario con id ${parsedId} no existe` });

    const usuario = await UsuarioService.ActualizarMetaHoras(parsedId, metaNumerica);
    return res.json({ mensaje: 'Meta de horas actualizada', usuario });
  } catch (error) {
    console.error('ERROR AL ACTUALIZAR META DE HORAS:', error);
    return res.status(500).json({ error: 'Error al actualizar la meta de horas' });
  }
};

// Con este controlador elimino un usuario de mi base de datos según su ID
export const EliminarUsuario = async (req, res) => {
  const parsedId = parseId(req.params.id);
  if (!parsedId) return res.status(400).json({ message: 'El ID del usuario no es válido' });

  const existe = await UsuarioService.ObtenerUsuarioPorId(parsedId);
  if (!existe) return res.status(404).json({ message: `Usuario con id ${parsedId} no existe` });

  await UsuarioService.EliminarUsuario(parsedId);
  return res.json({ message: `Usuario con id ${parsedId} eliminado` });
};

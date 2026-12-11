import * as SupervisorService from '../services/supervisor.service.js';
import { parseId, limpiarTexto } from '../utils/validaciones.js';

// Con este controlador obtengo la lista completa de supervisores registrados en mi base de datos
export const ObtenerSupervisores = async (_req, res) => {
  res.json(await SupervisorService.ObtenerSupervisores());
};

// Aquí busco un supervisor específico por su ID validando antes que sea un número válido
export const ObtenerSupervisorPorId = async (req, res) => {
  const parsedId = parseId(req.params.id);
  if (!parsedId) return res.status(400).send('El Id debe ser un número válido');

  const supervisor = await SupervisorService.ObtenerSupervisorPorId(parsedId);
  if (!supervisor) return res.status(404).send(`Supervisor con id ${parsedId} no existe`);
  return res.json(supervisor);
};

// Este bloque me ayuda a validar y guardar un nuevo supervisor en mi base de datos
export const CrearSupervisor = async (req, res) => {
  try {
    const { nombre, apellido, correo, fecha_nacimiento, password, clave } = req.body;
    const correoLimpio = limpiarTexto(correo) || '';

    if (!nombre || !correoLimpio) {
      return res.status(400).json({ error: 'Nombre y correo son obligatorios' });
    }

    const supervisorCreado = await SupervisorService.CrearSupervisor({
      nombre, apellido, correo: correoLimpio, fecha_nacimiento, clave: clave ?? password
    });
    return res.status(201).json({ message: 'Supervisor creado', supervisor: supervisorCreado });
  } catch (error) {
    console.error('ERROR AL CREAR SUPERVISOR:', error);
    if (error?.code === 'P2002') {
      return res.status(409).json({ error: 'Ya existe un supervisor registrado con ese correo' });
    }
    return res.status(500).json({ error: 'Error al crear el supervisor' });
  }
};

// Aquí actualizo los datos del perfil de un supervisor verificando existencia, campos obligatorios y correo único
export const ActualizarSupervisor = async (req, res) => {
  try {
    const parsedId = parseId(req.params.id);
    if (!parsedId) return res.status(400).json({ error: 'El ID del supervisor no es válido' });

    const { nombre, apellido, correo, fecha_nacimiento, password, clave } = req.body;
    const correoLimpio = limpiarTexto(correo) || '';
    if (!nombre || !correoLimpio) {
      return res.status(400).json({ error: 'Nombre y correo son obligatorios' });
    }

    const existe = await SupervisorService.ObtenerSupervisorPorId(parsedId);
    if (!existe) return res.status(404).json({ error: `Supervisor con id ${parsedId} no existe` });

    const supervisor = await SupervisorService.ActualizarSupervisor(parsedId, {
      nombre, apellido, correo: correoLimpio, fecha_nacimiento, clave: clave ?? password
    });
    return res.json({ mensaje: 'Perfil actualizado correctamente', supervisor });
  } catch (error) {
    console.error('ERROR AL ACTUALIZAR SUPERVISOR:', error);
    if (error?.code === 'P2002') {
      return res.status(409).json({ error: 'Ese correo ya está registrado por otra cuenta' });
    }
    return res.status(500).json({ error: 'Error al actualizar el perfil del supervisor' });
  }
};

// Con este controlador elimino un supervisor de mi base de datos según su ID
export const EliminarSupervisor = async (req, res) => {
  const parsedId = parseId(req.params.id);
  if (!parsedId) return res.status(400).json({ message: 'El ID del supervisor no es válido' });

  const existe = await SupervisorService.ObtenerSupervisorPorId(parsedId);
  if (!existe) return res.status(404).json({ message: `Supervisor con id ${parsedId} no existe` });

  await SupervisorService.EliminarSupervisor(parsedId);
  return res.json({ message: `Supervisor con id ${parsedId} eliminado` });
};

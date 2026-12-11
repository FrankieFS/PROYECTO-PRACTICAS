import fs from 'fs/promises';
import path from 'path';
import * as RegistroService from '../services/registroHoras.service.js';
import { parseId, limpiarTexto } from '../utils/validaciones.js';

// Este bloque me ayuda a recibir los datos de una nueva actividad (y su imagen de evidencia si la adjunto) para guardarla en mi base de datos
export const CrearRegistroHoras = async (req, res) => {
  try {
    const datos = req.body;
    if (!datos.fecha || !datos.horas || !datos.descripcion || !datos.usuarioId) {
      return res.status(400).json({ error: 'Faltan datos obligatorios' });
    }

    const nuevoRegistro = await RegistroService.CrearRegistro({
      ...datos,
      evidenciaUrl: req.file ? `/uploads/${req.file.filename}` : datos.evidenciaUrl || null,
      evidenciaNombre: req.file ? req.file.originalname : null,
      evidenciaTipo: req.file ? req.file.mimetype : null
    });
    return res.status(201).json({ mensaje: 'Registro guardado', registro: nuevoRegistro });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Error al guardar el registro' });
  }
};

// Aquí obtengo todos los registros de horas que pertenecen a un estudiante específico
export const ObtenerRegistrosUsuario = async (req, res) => {
  try {
    const registros = await RegistroService.ObtenerRegistros(req.params.usuarioId);
    return res.json(registros);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Error al obtener registros' });
  }
};

// Este bloque me permite eliminar un registro de horas (y su imagen local si tenía) siempre y cuando no haya sido aprobado todavía
export const EliminarRegistroHoras = async (req, res) => {
  try {
    const parsedId = parseId(req.params.id);
    if (!parsedId) return res.status(400).json({ error: 'El ID del registro no es válido' });

    const registroExistente = await RegistroService.ObtenerRegistroPorId(parsedId);
    if (!registroExistente) return res.status(404).json({ error: 'El registro no existe' });

    if ((registroExistente.estado || '').toLowerCase() === 'aprobado') {
      return res.status(403).json({ error: 'No se puede eliminar un registro que ya fue aprobado' });
    }

    await RegistroService.EliminarRegistro(parsedId);

    if (registroExistente.evidenciaUrl?.startsWith('/uploads/')) {
      await fs.unlink(path.resolve(registroExistente.evidenciaUrl.slice(1))).catch(() => {});
    }

    return res.json({ mensaje: 'Registro eliminado correctamente' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Error al eliminar el registro' });
  }
};

// Este bloque me permite aprobar o desaprobar (rechazar con motivo) un registro de horas desde la vista de supervisor
export const ActualizarEstadoRegistro = async (req, res) => {
  try {
    const parsedId = parseId(req.params.id);
    const { estado, supervisorId, observacion } = req.body;
    const observacionLimpia = limpiarTexto(observacion) || '';

    if (!parsedId) return res.status(400).json({ error: 'El ID del registro no es válido' });
    if (!['Aprobado', 'Rechazado', 'Pendiente'].includes(estado)) {
      return res.status(400).json({ error: 'El estado debe ser Aprobado, Rechazado o Pendiente' });
    }
    if (estado === 'Rechazado' && !observacionLimpia) {
      return res.status(400).json({ error: 'Por favor indica el motivo por el cual se desaprueba el registro' });
    }

    const existe = await RegistroService.ObtenerRegistroPorId(parsedId);
    if (!existe) return res.status(404).json({ error: 'El registro no existe' });

    const registro = await RegistroService.ActualizarEstado(parsedId, estado, supervisorId, observacionLimpia || null);
    return res.json({ mensaje: 'Estado del registro actualizado', registro });
  } catch (error) {
    console.error('ERROR AL ACTUALIZAR ESTADO DEL REGISTRO:', error);
    return res.status(500).json({ error: 'Error al actualizar el estado del registro' });
  }
};

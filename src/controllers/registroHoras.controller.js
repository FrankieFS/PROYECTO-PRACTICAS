import * as RegistroService from '../services/registroHoras.service.js';

export const CrearRegistroHoras = async (req, res) => {
    try {
        const datos = req.body;
        // Validación básica
        if (!datos.fecha || !datos.horas || !datos.descripcion || !datos.usuarioId) {
            return res.status(400).json({ error: 'Faltan datos obligatorios' });
        }

        const nuevoRegistro = await RegistroService.CrearRegistro(datos);
        res.status(201).json({ mensaje: 'Registro guardado', registro: nuevoRegistro });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al guardar el registro' });
    }
};

export const ObtenerRegistrosUsuario = async (req, res) => {
    try {
        const { usuarioId } = req.params;
        const registros = await RegistroService.ObtenerRegistros(usuarioId);
        res.json(registros);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al obtener registros' });
    }
};
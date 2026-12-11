import { Router } from 'express';
import * as RegistroController from '../controllers/registroHoras.controller.js';
import { subirEvidencia } from '../config/upload.js';

const router = Router();

// Aquí defino mis rutas para crear (con imagen opcional), consultar por alumno, actualizar estado y eliminar registros de horas
router.post('/', subirEvidencia, RegistroController.CrearRegistroHoras);
router.get('/usuario/:usuarioId', RegistroController.ObtenerRegistrosUsuario);
router.patch('/:id/estado', RegistroController.ActualizarEstadoRegistro);
router.delete('/:id', RegistroController.EliminarRegistroHoras);

export default router;

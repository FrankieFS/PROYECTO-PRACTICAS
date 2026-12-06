import { Router } from 'express';
import * as RegistroController from '../controllers/registroHoras.controller.js';

const router = Router();

// Ruta para guardar un registro: POST http://localhost:3000/api/registros
router.post('/', RegistroController.CrearRegistroHoras);

// Ruta para obtener registros de un alumno: GET http://localhost:3000/api/registros/usuario/1
router.get('/usuario/:usuarioId', RegistroController.ObtenerRegistrosUsuario);

export default router;
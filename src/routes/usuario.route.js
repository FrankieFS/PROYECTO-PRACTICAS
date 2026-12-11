import { Router } from 'express';
import * as UsuarioController from '../controllers/usuario.controller.js';

const router = Router();

// Aquí defino las rutas CRUD de mi API para gestionar usuarios (alumnos)
router.get('/', UsuarioController.ObtenerUsuarios);
router.get('/:id', UsuarioController.ObtenerUsuarioPorId);
router.post('/', UsuarioController.CrearUsuario);
router.put('/:id', UsuarioController.ActualizarUsuario);
router.patch('/:id/meta', UsuarioController.ActualizarMetaHoras);
router.delete('/:id', UsuarioController.EliminarUsuario);

export default router;

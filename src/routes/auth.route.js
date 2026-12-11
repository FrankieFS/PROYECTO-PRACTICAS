import { Router } from 'express';
import { login } from '../controllers/auth.controller.js';

const router = Router();

// Aquí expongo mi ruta POST /api/auth/login para validar el inicio de sesión
router.post('/login', login);

export default router;

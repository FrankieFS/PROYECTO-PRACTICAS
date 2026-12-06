import { Router } from 'express';
import * as SupervisorController from '../controllers/supervisor.controller.js';

const router = Router();

router.get('/', SupervisorController.ObtenerSupervisores);
router.get('/:id', SupervisorController.ObtenerSupervisorPorId);
router.post('/', SupervisorController.CrearSupervisor);
router.put('/:id', SupervisorController.ActualizarSupervisor);
router.delete('/:id', SupervisorController.EliminarSupervisor);

export default router;
import * as SupervisorRepo from '../repos/supervisor.repo.js';

export async function ObtenerSupervisores() {
    return await SupervisorRepo.ObtenerSupervisores();
}

export async function ObtenerSupervisorPorId(id) {
    return SupervisorRepo.ObtenerSupervisorPorId(id);
}

export async function CrearSupervisor(supervisor) {
    return SupervisorRepo.CrearSupervisor(supervisor);
}

export async function ActualizarSupervisor(id, supervisor) {
    return SupervisorRepo.ActualizarSupervisor(id, supervisor)
}

export async function EliminarSupervisor(id) {
    return SupervisorRepo.EliminarSupervisor(id);
}
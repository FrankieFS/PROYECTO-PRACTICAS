import * as SupervisorService from '../services/supervisor.service.js'

export const ObtenerSupervisores = async (req, res) => {
    const supervisores = await SupervisorService.ObtenerSupervisores();
    res.json(supervisores);
};

export const ObtenerSupervisorPorId = async (req, res) => {
    const { id } = req.params;

    if(id === undefined) {
        res.status(400).send('Por favor especificar el id');
        return;
    }

    if(isNaN(id)){
        res.status(400).send('El Id debe ser un número');
        return; 
    }

    const parsedId = parseInt(id);
    const supervisor = await SupervisorService.ObtenerSupervisorPorId(parsedId);

    if(!supervisor) {
        res.status(404).send(`Supervisor con id ${parsedId} no existe`);
        return;
    }

    res.json(supervisor);
};

export const CrearSupervisor = async (req, res) => {
    const supervisor = req.body;
    const supervisorCreado = await SupervisorService.CrearSupervisor(supervisor);

    res.status(201).json({message: 'Supervisor creado', supervisor: supervisorCreado});
};

export const ActualizarSupervisor = async (req, res) => {
    const { id } = req.params;
    const datos = req.body;

    const parsedId = parseInt(id);

    const SupervisorExistente = await SupervisorService.ObtenerSupervisorPorId(parsedId);

    if(!SupervisorExistente) {
        res.status(400)
            .json({ message: `Supervisor con id ${parsedId} no existe` });
            return;
    }

    const SupervisorActualizado = await SupervisorService.ActualizarSupervisor(parsedId, datos);

    res.json({mensaje: 'Supervisor actualizado', supervisor: SupervisorActualizado});
};

export const EliminarSupervisor = async (req, res) => {
    const { id } = req.params;

    const parsedId = parseInt(id);

    const SupervisorExistente = await SupervisorService.ObtenerSupervisorPorId(parsedId);

    if(!SupervisorExistente) {
        res.status(400)
            .json({ message: `Supervisor con id ${parsedId} no existe` });
            return;
    }

    await SupervisorService.EliminarSupervisor(parsedId);
    res.json({ message: `Supervisor con id ${parsedId} eliminado` });
};

import prisma from '../config/prisma.js';

export const login = async (req, res) => {
    try {
        const { correo, password } = req.body;

        // 1. Buscar en la tabla de usuarios
        const usuario = await prisma.usuario.findFirst({ where: { correo } });
        
        if (usuario && usuario.password === password) {
            return res.json({ mensaje: 'Login exitoso', rol: 'usuario', usuario });
        }

        // 2. Si no es usuario, buscar en supervisores
        const supervisor = await prisma.supervisor.findFirst({ where: { correo } });
        
        if (supervisor && supervisor.password === password) {
            return res.json({ mensaje: 'Login exitoso', rol: 'supervisor', usuario: supervisor });
        }

        // 3. Si no coincide ninguno
        res.status(401).json({ error: 'Correo o contraseña incorrectos' });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error en el servidor' });
    }
};
import prisma from '../config/prisma.js';
import { encriptarClave, verificarClave } from '../utils/password.js';
import { limpiarTexto } from '../utils/validaciones.js';

// Esta función auxiliar me evita repetir la verificación de credenciales para usuarios y supervisores
async function autenticarEnTabla(modelo, rol, correoLimpio, claveIngresada) {
  const cuenta = await modelo.findFirst({
    where: { correo: { equals: correoLimpio, mode: 'insensitive' } }
  });

  if (!cuenta?.clave) return null;

  const { valida, requiereMigracion } = await verificarClave(claveIngresada, cuenta.clave);
  if (!valida) return null;

  if (requiereMigracion) {
    await modelo.update({ where: { id: cuenta.id }, data: { clave: await encriptarClave(claveIngresada) } });
  }

  const { clave: _, ...cuentaSinClave } = cuenta;
  return { mensaje: 'Login exitoso', rol, usuario: cuentaSinClave };
}

// Este bloque me permite autenticar tanto a alumnos como a supervisores verificando su clave encriptada con bcrypt
export const login = async (req, res) => {
  try {
    const correoLimpio = limpiarTexto(req.body.correo) || '';
    const claveIngresada = req.body.password ?? req.body.clave;

    if (!correoLimpio || !claveIngresada) {
      return res.status(400).json({ error: 'Debe ingresar correo y contraseña' });
    }

    const sesion =
      (await autenticarEnTabla(prisma.usuario, 'usuario', correoLimpio, claveIngresada)) ||
      (await autenticarEnTabla(prisma.supervisor, 'supervisor', correoLimpio, claveIngresada));

    if (!sesion) return res.status(401).json({ error: 'Correo o contraseña incorrectos' });
    return res.json(sesion);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Error en el servidor' });
  }
};

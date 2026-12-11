import bcrypt from 'bcryptjs';

const SALT_ROUNDS = 10;
const REGEX_BCRYPT = /^\$2[aby]\$\d{2}\$/;

// Esta función me ayuda a saber si una clave guardada ya está encriptada con bcrypt
export function esHashBcrypt(valor) {
  return typeof valor === 'string' && REGEX_BCRYPT.test(valor);
}

// Este bloque me permite encriptar de forma segura la contraseña antes de guardarla en PostgreSQL
export async function encriptarClave(clave) {
  if (!clave || typeof clave !== 'string') return null;
  if (esHashBcrypt(clave)) return clave;
  return await bcrypt.hash(clave, SALT_ROUNDS);
}

// Con esta función comparo la contraseña ingresada al iniciar sesión contra el hash guardado en mi base de datos
export async function verificarClave(claveIngresada, claveGuardada) {
  if (!claveIngresada || !claveGuardada) {
    return { valida: false, requiereMigracion: false };
  }

  if (esHashBcrypt(claveGuardada)) {
    const coincide = await bcrypt.compare(claveIngresada, claveGuardada);
    return { valida: coincide, requiereMigracion: false };
  }

  // Si es una cuenta creada antes de activar bcrypt, valido y marco para encriptarla automáticamente
  const coincideTextoPlano = claveGuardada === claveIngresada;
  return { valida: coincideTextoPlano, requiereMigracion: coincideTextoPlano };
}

// Esta función auxiliar me ayuda a convertir y validar un ID como número entero positivo
export function parseId(id) {
  const parsed = Number(id);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
}

// Con esta función convierto una fecha recibida desde el frontend a Date válido o null si viene vacía
export function parsearFecha(fecha) {
  if (!fecha) return null;
  const fechaObj = new Date(fecha);
  return isNaN(fechaObj.getTime()) ? null : fechaObj;
}

// Esta función me permite quitar espacios sobrantes a cualquier texto antes de guardarlo en PostgreSQL
export function limpiarTexto(valor) {
  return typeof valor === 'string' ? valor.trim() : valor;
}

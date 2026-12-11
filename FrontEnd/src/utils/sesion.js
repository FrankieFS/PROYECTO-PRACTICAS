// Este helper me ayuda a leer los datos de la sesión actual desde localStorage en una sola línea
export function obtenerSesion() {
  const usuario = JSON.parse(localStorage.getItem('usuario'));
  const rol = (localStorage.getItem('rol') || 'usuario').toLowerCase();
  const esSupervisor = rol === 'supervisor';
  const etiquetaRol = esSupervisor ? 'Supervisor' : 'Alumno';
  const nombreCompleto = usuario
    ? `${usuario.nombre || ''} ${usuario.apellido || ''}`.trim() || 'Usuario'
    : 'Estudiante';
  const iniciales = `${(usuario?.nombre || 'U')[0]}${(usuario?.apellido || '')[0] || ''}`.toUpperCase();

  return { usuario, rol, esSupervisor, etiquetaRol, nombreCompleto, iniciales };
}

// Esta función me ayuda a formatear fechas de PostgreSQL (UTC) sin que se corra el día por la zona horaria
export function formatearFecha(fecha) {
  if (!fecha) return '';
  const fechaObj = new Date(fecha);
  return isNaN(fechaObj.getTime()) ? '' : fechaObj.toLocaleDateString('es-ES', { timeZone: 'UTC' });
}

// Con esta función convierto una fecha al formato YYYY-MM-DD para los inputs de tipo date
export function formatearFechaInput(fecha) {
  if (!fecha) return '';
  const fechaObj = new Date(fecha);
  return isNaN(fechaObj.getTime()) ? '' : fechaObj.toISOString().split('T')[0];
}

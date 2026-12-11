import { createContext, useContext } from 'react';

// Aquí creo el contexto global que me permite disparar notificaciones Snackbar desde cualquier página
export const NotificacionContext = createContext({
  mostrarNotificacion: () => {}
});

// Este hook me permite invocar mostrarNotificacion(mensaje, tipo) de forma rápida en cualquier componente
export function useNotificacion() {
  return useContext(NotificacionContext);
}

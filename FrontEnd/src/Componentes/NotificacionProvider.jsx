import { useState, useCallback } from 'react';
import { Snackbar, Alert } from '@mui/material';
import { NotificacionContext } from '../utils/notificacion';

// Este proveedor envuelve toda mi app y muestra alertas elegantes con Snackbar + Alert de Material UI en lugar de alert()
export default function NotificacionProvider({ children }) {
  const [notificacion, setNotificacion] = useState({
    abierta: false,
    mensaje: '',
    tipo: 'info'
  });

  // Esta función la llamo desde mis páginas pasando el texto y la severidad ('success', 'error', 'warning', 'info')
  const mostrarNotificacion = useCallback((mensaje, tipo = 'info') => {
    setNotificacion({ abierta: true, mensaje, tipo });
  }, []);

  // Aquí cierro el Snackbar cuando pasan los segundos configurados o cuando el usuario pulsa la X
  const cerrarNotificacion = (_event, reason) => {
    if (reason === 'clickaway') return;
    setNotificacion((prev) => ({ ...prev, abierta: false }));
  };

  return (
    <NotificacionContext.Provider value={{ mostrarNotificacion }}>
      {children}

      {/* Este componente renderiza la alerta flotante en la esquina inferior derecha */}
      <Snackbar
        open={notificacion.abierta}
        autoHideDuration={4000}
        onClose={cerrarNotificacion}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={cerrarNotificacion}
          severity={notificacion.tipo}
          variant="filled"
          sx={{ width: '100%', borderRadius: 2.5, fontWeight: 600, boxShadow: '0px 8px 24px rgba(15, 23, 42, 0.2)' }}
        >
          {notificacion.mensaje}
        </Alert>
      </Snackbar>
    </NotificacionContext.Provider>
  );
}

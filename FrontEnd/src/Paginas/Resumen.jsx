import { useState, useEffect } from 'react';
import { Box, Typography, Card, Divider } from '@mui/material';
import { History } from '@mui/icons-material';
import api from '../services/api';
import { obtenerSesion } from '../utils/sesion';
import { generarPdfRegistro } from '../utils/generarPdfRegistro';
import { useNotificacion } from '../utils/notificacion';
import TarjetaEstudiante from '../Componentes/TarjetaEstudiante';
import TarjetaRegistro from '../Componentes/TarjetaRegistro';

export default function Resumen() {
  // Aquí obtengo los datos del usuario en sesión y mi función global de alertas Snackbar
  const { usuario: usuarioLogueado, nombreCompleto } = obtenerSesion();
  const { mostrarNotificacion } = useNotificacion();
  const usuarioId = usuarioLogueado?.id;
  const correoUsuario = usuarioLogueado?.correo || '';

  const [registros, setRegistros] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [eliminandoId, setEliminandoId] = useState(null);

  // Este bloque me ayuda a traer desde mi backend todos los registros guardados del usuario actual
  useEffect(() => {
    const cargarRegistros = async () => {
      if (!usuarioId) {
        setLoading(false);
        return;
      }

      try {
        setError('');
        const { data } = await api.get(`/registros/usuario/${usuarioId}`);
        setRegistros(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('Error al cargar registros en Resumen:', err);
        setError('No se pudo cargar el historial de horas.');
      } finally {
        setLoading(false);
      }
    };

    cargarRegistros();
  }, [usuarioId]);

  const totalHoras = registros.reduce((total, reg) => total + Number(reg.horas || 0), 0);

  // Esta función me permite eliminar un registro pendiente desde la vista de Resumen
  const eliminarRegistro = async (id) => {
    if (!window.confirm('¿Seguro que deseas eliminar este registro de horas?')) return;

    setEliminandoId(id);
    try {
      await api.delete(`/registros/${id}`);
      // Remuevo el registro borrado del estado local para reflejar el cambio al instante
      setRegistros((prev) => prev.filter((reg) => reg.id !== id));
      mostrarNotificacion('Registro de horas eliminado correctamente.', 'success');
    } catch (err) {
      console.error('Error al eliminar registro:', err);
      mostrarNotificacion(err.response?.data?.error || 'No se pudo eliminar el registro.', 'error');
    } finally {
      setEliminandoId(null);
    }
  };

  return (
    <Box sx={{ width: '100%', maxWidth: 1000, mx: 'auto', mt: 4, mb: 4, px: { xs: 2, md: 0 } }}>
      <Box sx={{ mb: 4, textAlign: 'center' }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#222', mb: 1 }}>
          Resumen de Horas
        </Typography>
        <Typography variant="subtitle1" sx={{ color: 'var(--text-secondary)' }}>
          Prácticas preprofesionales
        </Typography>
      </Box>

      {/* Aquí coloco mi tarjeta de datos del estudiante junto con el total acumulado */}
      <TarjetaEstudiante nombre={nombreCompleto} correo={correoUsuario} totalHoras={totalHoras} />

      {/* En este panel listo el historial de horas; su estilo base de tarjeta viene de MuiCard en main.jsx */}
      <Card sx={{ p: { xs: 3, sm: 4 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
          <History sx={{ color: 'var(--brand-primary)', fontSize: 28 }} />
          <Typography variant="h6" sx={{ fontWeight: 800, color: '#2D3748' }}>
            Historial de horas registradas
          </Typography>
        </Box>

        <Divider sx={{ mb: 3 }} />

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {loading ? (
            <Typography sx={{ color: '#718096', py: 2 }}>Cargando historial...</Typography>
          ) : error ? (
            <Typography sx={{ color: '#DC2626', py: 2 }}>{error}</Typography>
          ) : registros.length === 0 ? (
            <Typography sx={{ color: '#718096', py: 2 }}>No hay registros de horas guardados todavía.</Typography>
          ) : (
            registros.map((reg) => (
              <TarjetaRegistro
                key={reg.id}
                registro={reg}
                variante="resumen"
                onEliminar={eliminarRegistro}
                onGenerarPdf={(registro) => generarPdfRegistro(registro, usuarioLogueado)}
                eliminando={eliminandoId === reg.id}
              />
            ))
          )}
        </Box>
      </Card>
    </Box>
  );
}

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Box, Typography, Grid, Card, Button } from '@mui/material';
import { AccessTime, CheckCircle, PendingActions, History, MoreTime } from '@mui/icons-material';
import api from '../services/api';
import { obtenerSesion } from '../utils/sesion';
import { generarPdfRegistro } from '../utils/generarPdfRegistro';
import { useNotificacion } from '../utils/notificacion';
import TarjetaRegistro from '../Componentes/TarjetaRegistro';
import MetaHorasCard from '../Componentes/MetaHorasCard';

const META_HORAS_PREDETERMINADA = 240;

export default function Dashboard() {
  // Aquí leo los datos de mi sesión actual y obtengo mi función global de alertas Snackbar
  const { usuario: usuarioLogueado, esSupervisor } = obtenerSesion();
  const { mostrarNotificacion } = useNotificacion();
  const nombreAlumno = usuarioLogueado?.nombre || 'Estudiante';
  const usuarioId = usuarioLogueado?.id;

  const [registros, setRegistros] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [eliminandoId, setEliminandoId] = useState(null);
  const [guardandoMeta, setGuardandoMeta] = useState(false);
  const [metaHoras, setMetaHoras] = useState(() => {
    const metaInicial = Number(usuarioLogueado?.meta_horas);
    return Number.isInteger(metaInicial) && metaInicial > 0 ? metaInicial : META_HORAS_PREDETERMINADA;
  });

  // Este bloque me ayuda a consultar los registros y la meta actualizada desde PostgreSQL apenas entro al Dashboard
  useEffect(() => {
    const cargarDatosDashboard = async () => {
      if (!usuarioId) {
        setLoading(false);
        return;
      }

      try {
        setError('');
        const peticiones = [api.get(`/registros/usuario/${usuarioId}`)];
        if (!esSupervisor) peticiones.push(api.get(`/usuarios/${usuarioId}`));

        const [respuestaRegistros, respuestaUsuario] = await Promise.all(peticiones);
        setRegistros(Array.isArray(respuestaRegistros.data) ? respuestaRegistros.data : []);

        if (respuestaUsuario?.data) {
          const metaDb = Number(respuestaUsuario.data.meta_horas);
          if (Number.isInteger(metaDb) && metaDb > 0) setMetaHoras(metaDb);
          localStorage.setItem('usuario', JSON.stringify(respuestaUsuario.data));
        }
      } catch (err) {
        console.error('Error al cargar registros en Dashboard:', err);
        setError('No se pudieron cargar los registros de la base de datos.');
      } finally {
        setLoading(false);
      }
    };

    cargarDatosDashboard();
  }, [usuarioId, esSupervisor]);

  // Con estos cálculos obtengo en tiempo real el total de horas, pendientes y aprobadas
  const totalHoras = registros.reduce((total, reg) => total + Number(reg.horas || 0), 0);
  const horasPendientes = registros
    .filter((reg) => (reg.estado || 'Pendiente').toLowerCase() === 'pendiente')
    .reduce((total, reg) => total + Number(reg.horas || 0), 0);
  const horasAprobadas = registros
    .filter((reg) => (reg.estado || '').toLowerCase() === 'aprobado')
    .reduce((total, reg) => total + Number(reg.horas || 0), 0);

  // Aquí agrupo mis 3 tarjetas superiores en un arreglo para renderizarlas con .map() sin repetir JSX
  const tarjetasResumen = [
    { titulo: 'Total Horas', valor: totalHoras, fondo: '#CFE2FF', borde: '#9EC5FE', colorTexto: '#1E3A8A', colorIcono: '#2563EB', icono: AccessTime },
    { titulo: 'Pendientes', valor: horasPendientes, fondo: '#FFE3B3', borde: '#FDBA74', colorTexto: '#7C2D12', colorIcono: '#D97706', icono: PendingActions },
    { titulo: 'Aprobadas', valor: horasAprobadas, fondo: '#C7F0D3', borde: '#86EFAC', colorTexto: '#14532D', colorIcono: '#16A34A', icono: CheckCircle }
  ];

  // Este bloque guarda la nueva meta personalizada de horas directamente en PostgreSQL
  const guardarMetaHoras = async (nuevaMeta) => {
    if (!usuarioId) {
      mostrarNotificacion('No se encontró una sesión activa.', 'warning');
      return false;
    }

    setGuardandoMeta(true);
    try {
      // Envío el PATCH a /api/usuarios/:id/meta y actualizo mi estado local y localStorage
      const { data } = await api.patch(`/usuarios/${usuarioId}/meta`, { meta_horas: nuevaMeta });
      setMetaHoras(data.usuario.meta_horas);
      localStorage.setItem('usuario', JSON.stringify(data.usuario));
      mostrarNotificacion(`Meta de horas actualizada a ${data.usuario.meta_horas} h.`, 'success');
      return true;
    } catch (err) {
      console.error('Error al actualizar meta de horas:', err);
      mostrarNotificacion(err.response?.data?.error || 'No se pudo actualizar la meta de horas.', 'error');
      return false;
    } finally {
      setGuardandoMeta(false);
    }
  };

  // Este bloque me ayuda a eliminar un registro pendiente de mi base de datos y actualizar la vista al instante
  const eliminarRegistro = async (id) => {
    if (!window.confirm('¿Seguro que deseas eliminar este registro de horas?')) return;

    setEliminandoId(id);
    try {
      await api.delete(`/registros/${id}`);
      // Quito el registro borrado de mi lista en memoria sin tener que recargar toda la página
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
    <Box sx={{ width: '100%', maxWidth: 1100, mx: 'auto', mt: 4, px: { xs: 2, md: 0 } }}>
      {/* Aquí muestro el saludo principal con el nombre del usuario que inició sesión */}
      <Box sx={{ mb: 5, textAlign: 'center' }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#222', mb: 1 }}>
          Hola, {nombreAlumno} 👋
        </Typography>
        <Typography variant="subtitle1" sx={{ color: 'var(--text-secondary)' }}>
          Aquí tienes el resumen de tus prácticas preprofesionales.
        </Typography>
      </Box>

      {/* En esta fila muestro mis tres cuadros centrados de resumen de horas */}
      <Grid container spacing={4} justifyContent="center">
        {tarjetasResumen.map(({ titulo, valor, fondo, borde, colorTexto, colorIcono, icono: Icono }) => (
          <Grid key={titulo} size={{ xs: 12, sm: 4 }}>
            {/* Cada tarjeta hereda borderRadius y sombra del tema global en main.jsx y solo personaliza su color pastel */}
            <Card
              sx={{
                bgcolor: fondo,
                border: `1px solid ${borde}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: 4,
                gap: 3,
                height: '100%',
                transition: 'transform 0.2s ease-in-out',
                '&:hover': { transform: 'translateY(-4px)' }
              }}
            >
              <Icono sx={{ fontSize: 60, color: colorIcono }} />
              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, color: colorTexto, mb: 0.5 }}>
                  {titulo}
                </Typography>
                <Typography variant="h3" sx={{ fontWeight: 900, color: '#0F172A', lineHeight: 1 }}>
                  {valor}
                </Typography>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Aquí coloco mi tarjeta modular de Meta de Horas con barra de progreso y edición */}
      <MetaHorasCard
        metaHoras={metaHoras}
        horasAprobadas={horasAprobadas}
        horasPendientes={horasPendientes}
        totalHoras={totalHoras}
        guardando={guardandoMeta}
        onGuardarMeta={guardarMetaHoras}
      />

      {/* En esta sección listo el historial de horas registradas con acceso rápido a Registrar Horas */}
      <Box sx={{ mt: 6, mb: 4, width: '100%' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <History sx={{ color: '#A0AEC0', fontSize: 28 }} />
            <Typography variant="h5" sx={{ fontWeight: 800, color: '#2D3748' }}>
              Historial de horas registradas
            </Typography>
          </Box>

          <Button
            component={Link}
            to="/registro-horas"
            variant="contained"
            startIcon={<MoreTime />}
            sx={{
              bgcolor: 'var(--brand-primary)',
              '&:hover': { bgcolor: 'var(--brand-primary-hover)', transform: 'translateY(-1px)' },
              px: 2.5,
              py: 1.1,
              boxShadow: '0px 4px 12px rgba(50, 101, 206, 0.25)',
              transition: 'all 0.2s ease-in-out'
            }}
          >
            Registrar Horas
          </Button>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          {loading ? (
            <Box sx={{ p: 3, bgcolor: 'white', borderRadius: 4, boxShadow: '0px 2px 10px rgba(0,0,0,0.03)' }}>
              <Typography sx={{ color: '#718096' }}>Cargando registros...</Typography>
            </Box>
          ) : error ? (
            <Box sx={{ p: 3, bgcolor: 'white', borderRadius: 4, boxShadow: '0px 2px 10px rgba(0,0,0,0.03)' }}>
              <Typography sx={{ color: '#DC2626' }}>{error}</Typography>
            </Box>
          ) : registros.length === 0 ? (
            <Box sx={{ p: 3, bgcolor: 'white', borderRadius: 4, boxShadow: '0px 2px 10px rgba(0,0,0,0.03)' }}>
              <Typography sx={{ color: '#718096' }}>No hay registros de horas guardados todavía.</Typography>
            </Box>
          ) : (
            registros.map((reg) => (
              <TarjetaRegistro
                key={reg.id}
                registro={reg}
                variante="dashboard"
                onEliminar={eliminarRegistro}
                onGenerarPdf={(registro) => generarPdfRegistro(registro, { ...usuarioLogueado, meta_horas: metaHoras })}
                eliminando={eliminandoId === reg.id}
              />
            ))
          )}
        </Box>
      </Box>
    </Box>
  );
}

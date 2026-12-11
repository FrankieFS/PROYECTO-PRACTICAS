import { useState, useEffect } from 'react';
import { Box, Typography, Card, Chip, Button, Divider, TextField, InputAdornment } from '@mui/material';
import { Group, History, ArrowBack, ChevronRight, Search, Email } from '@mui/icons-material';
import api from '../../services/api';
import { obtenerSesion } from '../../utils/sesion';
import { useNotificacion } from '../../utils/notificacion';
import TarjetaEstudiante from '../../Componentes/TarjetaEstudiante';
import TarjetaRegistro from '../../Componentes/TarjetaRegistro';
import VisorRegistroSupervisor from '../../Componentes/VisorRegistroSupervisor';

export default function SupervisorInicio() {
  // Aquí leo los datos del supervisor en sesión y obtengo mi función de alertas Snackbar
  const { usuario: supervisorLogueado } = obtenerSesion();
  const { mostrarNotificacion } = useNotificacion();
  const nombreSupervisor = supervisorLogueado?.nombre || 'Supervisor';
  const supervisorId = supervisorLogueado?.id;

  const [usuarios, setUsuarios] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [loadingUsuarios, setLoadingUsuarios] = useState(true);
  const [errorUsuarios, setErrorUsuarios] = useState('');

  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null);
  const [registrosUsuario, setRegistrosUsuario] = useState([]);
  const [loadingRegistros, setLoadingRegistros] = useState(false);
  const [errorRegistros, setErrorRegistros] = useState('');
  const [actualizandoId, setActualizandoId] = useState(null);

  const [registroActivo, setRegistroActivo] = useState(null);
  const [verImagenAbierta, setVerImagenAbierta] = useState(false);
  const [registroParaRechazar, setRegistroParaRechazar] = useState(null);
  const [motivoRechazo, setMotivoRechazo] = useState('');

  // Este bloque me ayuda a cargar todos los estudiantes registrados en mi base de datos PostgreSQL al abrir la vista
  useEffect(() => {
    let activo = true;

    const obtenerUsuarios = async () => {
      try {
        const { data } = await api.get('/usuarios');
        if (!activo) return;
        setErrorUsuarios('');
        setUsuarios(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('Error al cargar usuarios en panel de supervisor:', err);
        if (activo) setErrorUsuarios('No se pudo cargar la lista de usuarios registrados.');
      } finally {
        if (activo) setLoadingUsuarios(false);
      }
    };

    obtenerUsuarios();
    return () => {
      activo = false;
    };
  }, []);

  // Esta función me permite refrescar los contadores de alumnos cuando regreso a la lista principal
  const refrescarUsuarios = async () => {
    try {
      const { data } = await api.get('/usuarios');
      setErrorUsuarios('');
      setUsuarios(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Error al refrescar usuarios en panel de supervisor:', err);
      setErrorUsuarios('No se pudo cargar la lista de usuarios registrados.');
    }
  };

  // Cuando hago clic en un estudiante, este bloque consulta todos sus registros de horas en PostgreSQL
  const seleccionarUsuario = async (usuario) => {
    setUsuarioSeleccionado(usuario);
    setLoadingRegistros(true);
    setErrorRegistros('');

    try {
      const { data } = await api.get(`/registros/usuario/${usuario.id}`);
      setRegistrosUsuario(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Error al cargar registros del usuario:', err);
      setErrorRegistros('No se pudieron cargar los registros de este estudiante.');
      setRegistrosUsuario([]);
    } finally {
      setLoadingRegistros(false);
    }
  };

  // Este bloque me permite volver de los registros del estudiante hacia la lista general de alumnos
  const volverALista = () => {
    setUsuarioSeleccionado(null);
    setRegistrosUsuario([]);
    setErrorRegistros('');
    setRegistroActivo(null);
    setVerImagenAbierta(false);
    setRegistroParaRechazar(null);
    setMotivoRechazo('');
    refrescarUsuarios();
  };

  // Esta función me ayuda a aprobar o desaprobar (con observación) un registro en PostgreSQL y refrescar la vista
  const cambiarEstadoRegistro = async (registroId, nuevoEstado, observacion = null) => {
    setActualizandoId(registroId);
    try {
      // Envío el PATCH con el nuevo estado, el id del supervisor que evalúa y la observación si fue rechazado
      const { data } = await api.patch(`/registros/${registroId}/estado`, {
        estado: nuevoEstado,
        supervisorId,
        observacion
      });

      // Actualizo tanto la lista de registros como el visor modal abierto para reflejar el cambio al instante
      const actualizado = data.registro;
      setRegistrosUsuario((prev) => prev.map((reg) => (reg.id === registroId ? { ...reg, ...actualizado } : reg)));
      setRegistroActivo((prev) => (prev && prev.id === registroId ? { ...prev, ...actualizado } : prev));
      mostrarNotificacion(
        nuevoEstado === 'Aprobado'
          ? 'Registro de horas aprobado correctamente.'
          : 'Registro desaprobado con observación registrada.',
        'success'
      );
      return true;
    } catch (err) {
      console.error('Error al cambiar estado del registro:', err);
      mostrarNotificacion(err.response?.data?.error || 'No se pudo actualizar el estado del registro.', 'error');
      return false;
    } finally {
      setActualizandoId(null);
    }
  };

  // Aquí abro el globo modal donde el supervisor escribe el motivo por el cual desaprueba un registro
  const abrirModalRechazo = (registro) => {
    setRegistroParaRechazar(registro);
    setMotivoRechazo(registro?.observacion || '');
  };

  // Este bloque valida el motivo escrito y envía la desaprobación al backend
  const confirmarDesaprobacion = async (e) => {
    e.preventDefault();
    const motivoLimpio = motivoRechazo.trim();
    if (!motivoLimpio) {
      mostrarNotificacion('Por favor escribe el motivo por el cual se desaprueba este registro.', 'warning');
      return;
    }

    const ok = await cambiarEstadoRegistro(registroParaRechazar.id, 'Rechazado', motivoLimpio);
    if (ok) {
      setRegistroParaRechazar(null);
      setMotivoRechazo('');
    }
  };

  // Aquí filtro en tiempo real la lista de alumnos según lo que escriba en el buscador
  const usuariosFiltrados = usuarios.filter((u) =>
    `${u.nombre || ''} ${u.apellido || ''} ${u.correo || ''}`.toLowerCase().includes(busqueda.trim().toLowerCase())
  );

  // Si tengo un alumno seleccionado, muestro sus datos, la lista de registros y mis visores modales
  if (usuarioSeleccionado) {
    const nombreCompletoAlumno = `${usuarioSeleccionado.nombre || ''} ${usuarioSeleccionado.apellido || ''}`.trim();
    const totalHorasAlumno = registrosUsuario.reduce((total, reg) => total + Number(reg.horas || 0), 0);

    return (
      <Box sx={{ width: '100%', maxWidth: 1100, mx: 'auto', mt: 4, mb: 4, px: { xs: 2, md: 0 } }}>
        <Button
          type="button"
          variant="outlined"
          startIcon={<ArrowBack />}
          onClick={volverALista}
          sx={{
            mb: 3,
            color: 'var(--brand-primary)',
            borderColor: 'var(--border-color)',
            '&:hover': { borderColor: 'var(--brand-primary)', bgcolor: 'rgba(50, 101, 206, 0.04)' },
            px: 2.5,
            py: 1,
            fontWeight: 600
          }}
        >
          Volver a usuarios registrados
        </Button>

        <TarjetaEstudiante nombre={nombreCompletoAlumno} correo={usuarioSeleccionado.correo} totalHoras={totalHorasAlumno} rol="usuario" />

        {/* En este bloque listo todos los registros del alumno; al hacer clic en uno abro su visor completo */}
        <Box sx={{ mt: 4, width: '100%' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1, mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <History sx={{ color: 'var(--brand-primary)', fontSize: 28 }} />
              <Typography variant="h5" sx={{ fontWeight: 800, color: '#2D3748' }}>
                Registros de horas del estudiante
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: 'var(--text-secondary)' }}>
              Haz clic en un registro para leer el escrito completo y ver su evidencia.
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            {loadingRegistros ? (
              <Box sx={{ p: 3, bgcolor: 'white', borderRadius: 4, boxShadow: '0px 2px 10px rgba(0,0,0,0.03)' }}>
                <Typography sx={{ color: '#718096' }}>Cargando registros del estudiante...</Typography>
              </Box>
            ) : errorRegistros ? (
              <Box sx={{ p: 3, bgcolor: 'white', borderRadius: 4, boxShadow: '0px 2px 10px rgba(0,0,0,0.03)' }}>
                <Typography sx={{ color: '#DC2626' }}>{errorRegistros}</Typography>
              </Box>
            ) : registrosUsuario.length === 0 ? (
              <Box sx={{ p: 3, bgcolor: 'white', borderRadius: 4, boxShadow: '0px 2px 10px rgba(0,0,0,0.03)' }}>
                <Typography sx={{ color: '#718096' }}>Este estudiante aún no tiene registros de horas guardados.</Typography>
              </Box>
            ) : (
              registrosUsuario.map((reg) => (
                <TarjetaRegistro
                  key={reg.id}
                  registro={reg}
                  variante="dashboard"
                  mostrarEliminar={false}
                  onSeleccionar={(registro) => {
                    setVerImagenAbierta(false);
                    setRegistroActivo(registro);
                  }}
                  onAprobar={(id) => cambiarEstadoRegistro(id, 'Aprobado')}
                  onDesaprobar={() => abrirModalRechazo(reg)}
                  actualizando={actualizandoId === reg.id}
                />
              ))
            )}
          </Box>
        </Box>

        <VisorRegistroSupervisor
          nombreAlumno={nombreCompletoAlumno}
          registroActivo={registroActivo}
          verImagenAbierta={verImagenAbierta}
          registroParaRechazar={registroParaRechazar}
          motivoRechazo={motivoRechazo}
          actualizandoId={actualizandoId}
          onCerrarDetalle={() => {
            setVerImagenAbierta(false);
            setRegistroActivo(null);
          }}
          onAbrirImagen={() => setVerImagenAbierta(true)}
          onCerrarImagen={() => setVerImagenAbierta(false)}
          onAprobar={(id) => cambiarEstadoRegistro(id, 'Aprobado')}
          onAbrirRechazo={abrirModalRechazo}
          onCerrarRechazo={() => {
            setRegistroParaRechazar(null);
            setMotivoRechazo('');
          }}
          onCambiarMotivo={setMotivoRechazo}
          onConfirmarRechazo={confirmarDesaprobacion}
        />
      </Box>
    );
  }

  // Vista principal de Inicio del Supervisor: lista de estudiantes registrados
  return (
    <Box sx={{ width: '100%', maxWidth: 1100, mx: 'auto', mt: 4, mb: 4, px: { xs: 2, md: 0 } }}>
      <Box sx={{ mb: 4, textAlign: 'center' }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#222', mb: 1 }}>
          Hola, {nombreSupervisor} 👋
        </Typography>
        <Typography variant="subtitle1" sx={{ color: 'var(--text-secondary)' }}>
          Selecciona un estudiante registrado para revisar, aprobar o desaprobar sus horas de prácticas.
        </Typography>
      </Box>

      {/* Esta tarjeta contiene el buscador y la lista de alumnos; hereda su diseño base desde MuiCard en main.jsx */}
      <Card sx={{ p: { xs: 3, sm: 4 } }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: { xs: 'stretch', sm: 'center' },
            justifyContent: 'space-between',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 2,
            mb: 2.5
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Group sx={{ color: 'var(--brand-primary)', fontSize: 30 }} />
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#2D3748' }}>
              Usuarios registrados
            </Typography>
            <Chip label={usuarios.length} size="small" sx={{ fontWeight: 800, bgcolor: '#CFE2FF', color: '#1E3A8A' }} />
          </Box>

          <TextField
            size="small"
            placeholder="Buscar alumno por nombre o correo..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Search sx={{ color: '#64748B', fontSize: 20 }} />
                  </InputAdornment>
                )
              }
            }}
            sx={{ width: { xs: '100%', sm: 320 } }}
          />
        </Box>

        <Divider sx={{ mb: 3 }} />

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {loadingUsuarios ? (
            <Typography sx={{ color: '#718096', py: 2 }}>Cargando usuarios registrados...</Typography>
          ) : errorUsuarios ? (
            <Typography sx={{ color: '#DC2626', py: 2 }}>{errorUsuarios}</Typography>
          ) : usuariosFiltrados.length === 0 ? (
            <Typography sx={{ color: '#718096', py: 2 }}>No se encontraron usuarios registrados.</Typography>
          ) : (
            usuariosFiltrados.map((usuario) => {
              const nombreCompleto = `${usuario.nombre || ''} ${usuario.apellido || ''}`.trim() || 'Estudiante';
              const iniciales = `${(usuario.nombre || 'E')[0]}${(usuario.apellido || '')[0] || ''}`.toUpperCase();
              const registros = Array.isArray(usuario.registros) ? usuario.registros : [];
              const totalHoras = registros.reduce((acc, r) => acc + Number(r.horas || 0), 0);
              const pendientes = registros.filter((r) => (r.estado || 'Pendiente').toLowerCase() === 'pendiente').length;
              const aprobadas = registros
                .filter((r) => (r.estado || '').toLowerCase() === 'aprobado')
                .reduce((acc, r) => acc + Number(r.horas || 0), 0);

              return (
                <Box
                  key={usuario.id}
                  onClick={() => seleccionarUsuario(usuario)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      seleccionarUsuario(usuario);
                    }
                  }}
                  sx={{
                    display: 'flex',
                    alignItems: { xs: 'flex-start', sm: 'center' },
                    justifyContent: 'space-between',
                    flexDirection: { xs: 'column', sm: 'row' },
                    gap: 2,
                    p: 2.5,
                    borderRadius: 3.5,
                    bgcolor: 'var(--bg-muted)',
                    border: '1px solid var(--border-color)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease-in-out',
                    '&:hover': {
                      bgcolor: '#EFF6FF',
                      borderColor: '#93C5FD',
                      transform: 'translateY(-2px)',
                      boxShadow: '0px 6px 16px rgba(50, 101, 206, 0.08)'
                    }
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, minWidth: 0 }}>
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 3,
                        bgcolor: '#CFE2FF',
                        border: '1px solid #9EC5FE',
                        color: '#1E3A8A',
                        fontWeight: 800,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}
                    >
                      {iniciales}
                    </Box>

                    <Box sx={{ minWidth: 0 }}>
                      <Typography sx={{ fontWeight: 800, color: '#1A202C', fontSize: '1.05rem' }}>{nombreCompleto}</Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.7, mt: 0.3 }}>
                        <Email sx={{ fontSize: 15, color: '#64748B' }} />
                        <Typography variant="body2" sx={{ color: 'var(--text-secondary)', wordBreak: 'break-word' }}>
                          {usuario.correo || 'Sin correo'}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1.2, flexShrink: 0 }}>
                    <Chip label={`${aprobadas} / ${usuario.meta_horas || 240} h aprobadas`} size="small" sx={{ fontWeight: 700, bgcolor: '#C7F0D3', color: '#14532D' }} />
                    <Chip label={`${totalHoras} h registradas`} size="small" sx={{ fontWeight: 700, bgcolor: '#CFE2FF', color: '#1E3A8A' }} />
                    {pendientes > 0 && (
                      <Chip label={`${pendientes} ${pendientes === 1 ? 'pendiente' : 'pendientes'}`} size="small" sx={{ fontWeight: 700, bgcolor: '#FFE3B3', color: '#7C2D12' }} />
                    )}
                    <ChevronRight sx={{ color: 'var(--brand-primary)' }} />
                  </Box>
                </Box>
              );
            })
          )}
        </Box>
      </Card>
    </Box>
  );
}

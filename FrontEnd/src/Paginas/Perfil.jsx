import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Box, Typography, Card, Grid, Chip, Divider, Button, TextField } from '@mui/material';
import { School, SupervisorAccount, Email, Person, Badge, CalendarMonth, ArrowBack, Edit, Save, Close } from '@mui/icons-material';
import api from '../services/api';
import { obtenerSesion, formatearFecha, formatearFechaInput } from '../utils/sesion';

export default function Perfil() {
  const sesionInicial = obtenerSesion();
  const [usuarioLogueado, setUsuarioLogueado] = useState(sesionInicial.usuario);
  const { esSupervisor, etiquetaRol } = sesionInicial;

  const [editando, setEditando] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [formData, setFormData] = useState({
    nombre: usuarioLogueado?.nombre || '',
    apellido: usuarioLogueado?.apellido || '',
    correo: usuarioLogueado?.correo || '',
    fecha_nacimiento: formatearFechaInput(usuarioLogueado?.fecha_nacimiento),
    clave: ''
  });

  const nombre = usuarioLogueado?.nombre || 'No registrado';
  const apellido = usuarioLogueado?.apellido || 'No registrado';
  const nombreCompleto = usuarioLogueado ? `${usuarioLogueado.nombre || ''} ${usuarioLogueado.apellido || ''}`.trim() : 'Usuario';
  const correo = usuarioLogueado?.correo || 'Sin correo registrado';
  const fechaNacimiento = formatearFecha(usuarioLogueado?.fecha_nacimiento) || 'No registrada';
  const iniciales = `${(usuarioLogueado?.nombre || 'U')[0]}${(usuarioLogueado?.apellido || '')[0] || ''}`.toUpperCase();

  // Aquí agrupo los datos personales en un arreglo para renderizar cada tarjeta con .map() sin repetir código
  const datosPersonales = [
    { etiqueta: 'Nombre', valor: nombre, icono: Person, columnas: 6 },
    { etiqueta: 'Apellido', valor: apellido, icono: Person, columnas: 6 },
    { etiqueta: 'Correo institucional', valor: correo, icono: Email, columnas: 6 },
    { etiqueta: 'Fecha de nacimiento', valor: fechaNacimiento, icono: CalendarMonth, columnas: 6 },
    { etiqueta: 'Rol en el sistema', valor: `${etiquetaRol} — Instituto Superior Tecnológico Liceo Cristiano`, icono: Badge, columnas: 12 }
  ];

  // Esta función me permite abrir el formulario de edición precargado con mis datos actuales
  const iniciarEdicion = () => {
    setFormData({
      nombre: usuarioLogueado?.nombre || '',
      apellido: usuarioLogueado?.apellido || '',
      correo: usuarioLogueado?.correo || '',
      fecha_nacimiento: formatearFechaInput(usuarioLogueado?.fecha_nacimiento),
      clave: ''
    });
    setEditando(true);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Este bloque me permite guardar mis cambios de perfil (y nueva clave encriptada si la ingresé) en PostgreSQL
  const guardarCambios = async (e) => {
    e.preventDefault();
    if (!usuarioLogueado?.id) {
      alert('No se encontró una sesión activa.');
      return;
    }

    setGuardando(true);
    try {
      const endpoint = esSupervisor ? '/supervisores' : '/usuarios';
      const payload = {
        nombre: formData.nombre.trim(),
        apellido: formData.apellido.trim(),
        correo: formData.correo.trim(),
        fecha_nacimiento: formData.fecha_nacimiento || null,
        ...(formData.clave.trim() && { clave: formData.clave })
      };

      const { data } = await api.put(`${endpoint}/${usuarioLogueado.id}`, payload);
      const perfilActualizado = esSupervisor ? data.supervisor : data.usuario;

      setUsuarioLogueado(perfilActualizado);
      localStorage.setItem('usuario', JSON.stringify(perfilActualizado));
      setEditando(false);
      alert('¡Perfil actualizado correctamente!');
    } catch (error) {
      console.error('Error al actualizar perfil:', error);
      alert(error.response?.data?.error || 'No se pudo actualizar el perfil.');
    } finally {
      setGuardando(false);
    }
  };

  return (
    <Box sx={{ width: '100%', maxWidth: 850, mx: 'auto', mt: 4, mb: 4, px: { xs: 2, md: 0 } }}>
      <Box sx={{ mb: 4, textAlign: 'center' }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#222', mb: 1 }}>
          Mi Perfil
        </Typography>
        <Typography variant="subtitle1" sx={{ color: 'var(--text-secondary)' }}>
          Consulta y actualiza la información de tu cuenta en la plataforma.
        </Typography>
      </Box>

      {/* En esta tarjeta organizo los datos personales, la etiqueta de rol y la edición de mi cuenta */}
      <Card
        sx={{
          borderRadius: 5,
          bgcolor: 'white',
          border: '1px solid var(--border-color)',
          boxShadow: '0px 8px 24px rgba(0,0,0,0.05)',
          p: { xs: 3, sm: 4 },
          mb: 3
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: { xs: 'flex-start', sm: 'center' },
            justifyContent: 'space-between',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 2.5
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5 }}>
            <Box
              sx={{
                width: 72,
                height: 72,
                borderRadius: 4,
                bgcolor: esSupervisor ? '#C7F0D3' : '#CFE2FF',
                border: `2px solid ${esSupervisor ? '#86EFAC' : '#9EC5FE'}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: esSupervisor ? '#14532D' : '#1E3A8A',
                fontSize: '1.5rem',
                fontWeight: 800,
                flexShrink: 0
              }}
            >
              {iniciales}
            </Box>

            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1.2, mb: 0.5 }}>
                <Typography variant="h5" sx={{ fontWeight: 800, color: '#1A202C' }}>
                  {nombreCompleto}
                </Typography>
                <Chip
                  icon={esSupervisor ? <SupervisorAccount /> : <School />}
                  label={etiquetaRol}
                  size="small"
                  sx={{
                    fontWeight: 700,
                    bgcolor: esSupervisor ? '#C7F0D3' : '#CFE2FF',
                    color: esSupervisor ? '#14532D' : '#1E3A8A',
                    border: `1px solid ${esSupervisor ? '#86EFAC' : '#9EC5FE'}`,
                    '& .MuiChip-icon': { color: esSupervisor ? '#16A34A' : '#2563EB' }
                  }}
                />
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                <Email sx={{ fontSize: 17, color: '#66758a' }} />
                <Typography variant="body2" sx={{ color: 'var(--text-secondary)', wordBreak: 'break-word' }}>
                  {correo}
                </Typography>
              </Box>
            </Box>
          </Box>

          {!editando && (
            <Button
              type="button"
              variant="contained"
              startIcon={<Edit />}
              onClick={iniciarEdicion}
              sx={{
                bgcolor: 'var(--brand-primary)',
                '&:hover': { bgcolor: 'var(--brand-primary-hover)' },
                borderRadius: 2.5,
                px: 2.5,
                py: 1,
                fontWeight: 700,
                textTransform: 'none',
                boxShadow: '0px 4px 12px rgba(50, 101, 206, 0.22)'
              }}
            >
              Editar perfil
            </Button>
          )}
        </Box>

        <Divider sx={{ my: 3.5 }} />

        {editando ? (
          <form onSubmit={guardarCambios}>
            <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#2D3748', mb: 2.5 }}>
              Editar información personal
            </Typography>

            <Grid container spacing={2.5}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField label="Nombre" name="nombre" value={formData.nombre} onChange={handleChange} required fullWidth sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2.5 } }} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField label="Apellido" name="apellido" value={formData.apellido} onChange={handleChange} required fullWidth sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2.5 } }} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField label="Correo institucional" type="email" name="correo" value={formData.correo} onChange={handleChange} required fullWidth sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2.5 } }} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField label="Fecha de nacimiento" type="date" name="fecha_nacimiento" value={formData.fecha_nacimiento} onChange={handleChange} slotProps={{ inputLabel: { shrink: true } }} fullWidth sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2.5 } }} />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField label="Nueva contraseña (opcional)" type="password" name="clave" placeholder="Déjalo vacío si deseas mantener tu contraseña actual" value={formData.clave} onChange={handleChange} fullWidth sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2.5 } }} />
              </Grid>
            </Grid>

            <Box sx={{ display: 'flex', justifyContent: 'flex-end', flexWrap: 'wrap', gap: 1.5, mt: 4 }}>
              <Button
                type="button"
                variant="outlined"
                disabled={guardando}
                startIcon={<Close />}
                onClick={() => setEditando(false)}
                sx={{ color: '#475569', borderColor: 'var(--border-color)', borderRadius: 2.5, px: 2.5, py: 1, fontWeight: 600, textTransform: 'none' }}
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                variant="contained"
                disabled={guardando}
                startIcon={<Save />}
                sx={{ bgcolor: 'var(--brand-primary)', '&:hover': { bgcolor: 'var(--brand-primary-hover)' }, borderRadius: 2.5, px: 3, py: 1, fontWeight: 700, textTransform: 'none', boxShadow: '0px 4px 12px rgba(50, 101, 206, 0.25)' }}
              >
                {guardando ? 'Guardando...' : 'Guardar cambios'}
              </Button>
            </Box>
          </form>
        ) : (
          <>
            <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#2D3748', mb: 2.5 }}>
              Información personal
            </Typography>

            <Grid container spacing={2.5}>
              {datosPersonales.map(({ etiqueta, valor, icono: Icono, columnas }) => (
                <Grid key={etiqueta} size={{ xs: 12, sm: columnas }}>
                  <Box sx={{ p: 2.5, borderRadius: 3.5, bgcolor: 'var(--bg-muted)', border: '1px solid var(--border-color)' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.6 }}>
                      <Icono sx={{ fontSize: 18, color: 'var(--brand-primary)' }} />
                      <Typography variant="caption" sx={{ fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
                        {etiqueta}
                      </Typography>
                    </Box>
                    <Typography sx={{ fontWeight: 700, color: '#1A202C', wordBreak: 'break-word' }}>{valor}</Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>

            <Box sx={{ mt: 4 }}>
              <Button
                component={Link}
                to={esSupervisor ? '/supervisor/inicio' : '/dashboard'}
                variant="outlined"
                startIcon={<ArrowBack />}
                sx={{
                  color: 'var(--brand-primary)',
                  borderColor: 'var(--border-color)',
                  '&:hover': { borderColor: 'var(--brand-primary)', bgcolor: 'rgba(50, 101, 206, 0.04)' },
                  borderRadius: 2.5,
                  px: 2.5,
                  py: 1.1,
                  fontWeight: 600,
                  textTransform: 'none'
                }}
              >
                {esSupervisor ? 'Volver al Inicio' : 'Volver al Dashboard'}
              </Button>
            </Box>
          </>
        )}
      </Card>
    </Box>
  );
}

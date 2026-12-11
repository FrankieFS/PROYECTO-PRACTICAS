import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Box, Typography, Card, Grid, TextField, Button, Divider, IconButton, Tooltip } from '@mui/material';
import { MoreTime, Save, ArrowBack, CloudUpload, AddPhotoAlternate, Close } from '@mui/icons-material';
import api from '../services/api';
import { obtenerSesion } from '../utils/sesion';
import TarjetaEstudiante from '../Componentes/TarjetaEstudiante';

export default function RegistroHoras() {
  // Aquí obtengo los datos de mi usuario en sesión para asociarle sus registros de horas
  const { usuario: usuarioLogueado, nombreCompleto } = obtenerSesion();
  const usuarioId = usuarioLogueado?.id;
  const correoUsuario = usuarioLogueado?.correo || '';

  const [fecha, setFecha] = useState(new Date().toISOString().split('T')[0]);
  const [horas, setHoras] = useState('');
  const [actividades, setActividades] = useState('');
  const [evidencia, setEvidencia] = useState(null);
  const [vistaPrevia, setVistaPrevia] = useState('');
  const [loading, setLoading] = useState(false);
  const inputArchivoRef = useRef(null);

  // Aquí libero la URL temporal de la vista previa cuando cambia la imagen o cierro la página
  useEffect(() => () => {
    if (vistaPrevia) URL.revokeObjectURL(vistaPrevia);
  }, [vistaPrevia]);

  // Esta función me ayuda a validar que el archivo elegido sea una imagen de máximo 5 MB
  const manejarCambioImagen = (e) => {
    const archivo = e.target.files?.[0];
    if (!archivo) return;

    if (!archivo.type.startsWith('image/')) {
      alert('Por favor selecciona únicamente un archivo de imagen (JPG, PNG, WEBP, etc.).');
      e.target.value = '';
      return;
    }

    if (archivo.size > 5 * 1024 * 1024) {
      alert('La imagen no debe superar los 5 MB.');
      e.target.value = '';
      return;
    }

    if (vistaPrevia) URL.revokeObjectURL(vistaPrevia);
    setEvidencia(archivo);
    setVistaPrevia(URL.createObjectURL(archivo));
  };

  // Con esta función limpio la imagen seleccionada antes de enviar o después de guardar
  const quitarEvidencia = () => {
    if (vistaPrevia) URL.revokeObjectURL(vistaPrevia);
    setEvidencia(null);
    setVistaPrevia('');
    if (inputArchivoRef.current) inputArchivoRef.current.value = '';
  };

  // Este bloque me ayudará a enviar el registro junto con su imagen usando FormData hacia mi base de datos PostgreSQL
  const guardarRegistro = async (e) => {
    e.preventDefault();
    if (!usuarioId) {
      alert('No se encontró una sesión activa. Por favor inicia sesión nuevamente.');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('fecha', fecha);
      formData.append('horas', horas);
      formData.append('descripcion', actividades);
      formData.append('usuarioId', String(usuarioId));
      if (evidencia) formData.append('evidencia', evidencia);

      await api.post('/registros', formData);

      alert('¡Registro guardado con éxito en PostgreSQL!');
      setActividades('');
      setHoras('');
      quitarEvidencia();
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.error || 'Error al guardar. Revisa la consola.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ width: '100%', maxWidth: 850, mx: 'auto', mt: 4, mb: 4, px: { xs: 2, md: 0 } }}>
      {/* Aquí muestro el encabezado centrado de mi página de registro de horas */}
      <Box sx={{ mb: 4, textAlign: 'center' }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#222', mb: 1 }}>
          Registrar Horas
        </Typography>
        <Typography variant="subtitle1" sx={{ color: 'var(--text-secondary)' }}>
          Registra las actividades realizadas en tus prácticas preprofesionales.
        </Typography>
      </Box>

      {/* Aquí coloco mi tarjeta reutilizable con el nombre, correo y rol del usuario actual */}
      <TarjetaEstudiante nombre={nombreCompleto} correo={correoUsuario} />

      {/* Este panel contiene el formulario principal donde registro cada jornada de horas */}
      <Card
        sx={{
          borderRadius: 5,
          bgcolor: 'white',
          border: '1px solid var(--border-color)',
          boxShadow: '0px 8px 24px rgba(0,0,0,0.05)',
          p: { xs: 3, sm: 4 }
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
          <MoreTime sx={{ color: 'var(--brand-primary)', fontSize: 30 }} />
          <Typography variant="h6" sx={{ fontWeight: 800, color: '#2D3748' }}>
            Nuevo registro de actividad
          </Typography>
        </Box>

        <Divider sx={{ mb: 3 }} />

        <form onSubmit={guardarRegistro}>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, sm: 7 }}>
              <TextField
                label="Fecha de la actividad"
                type="date"
                value={fecha}
                onChange={(e) => setFecha(e.target.value)}
                required
                fullWidth
                slotProps={{ inputLabel: { shrink: true } }}
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2.5 } }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 5 }}>
              <TextField
                label="Horas realizadas"
                type="number"
                placeholder="Ej: 4"
                value={horas}
                onChange={(e) => setHoras(e.target.value)}
                required
                fullWidth
                slotProps={{ htmlInput: { min: 1, max: 24 } }}
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2.5 } }}
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <TextField
                label="Actividades realizadas"
                placeholder="Describe detalladamente las actividades desarrolladas durante esta jornada..."
                value={actividades}
                onChange={(e) => setActividades(e.target.value)}
                required
                fullWidth
                multiline
                minRows={5}
                maxRows={10}
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2.5 } }}
              />
            </Grid>

            {/* Aquí agrego el campo opcional para adjuntar una imagen como evidencia visual */}
            <Grid size={{ xs: 12 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#2D3748', mb: 1 }}>
                Evidencia visual (opcional)
              </Typography>

              <Box
                sx={{
                  p: 2.5,
                  borderRadius: 2.5,
                  border: '1px dashed #CBD5E1',
                  bgcolor: 'var(--bg-muted)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 2
                }}
              >
                <input ref={inputArchivoRef} id="evidencia-imagen" type="file" accept="image/*" onChange={manejarCambioImagen} style={{ display: 'none' }} />

                {evidencia ? (
                  <>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, minWidth: 0 }}>
                      <Box
                        component="img"
                        src={vistaPrevia}
                        alt="Vista previa de evidencia"
                        sx={{ width: 60, height: 60, borderRadius: 2, objectFit: 'cover', border: '1px solid var(--border-color)', flexShrink: 0 }}
                      />
                      <Box sx={{ minWidth: 0 }}>
                        <Typography sx={{ fontWeight: 700, color: '#1A202C', fontSize: '0.92rem', wordBreak: 'break-word' }}>
                          {evidencia.name}
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'var(--text-secondary)' }}>
                          {(evidencia.size / 1024).toFixed(1)} KB
                        </Typography>
                      </Box>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Button
                        component="label"
                        htmlFor="evidencia-imagen"
                        variant="outlined"
                        size="small"
                        startIcon={<AddPhotoAlternate fontSize="small" />}
                        sx={{ color: 'var(--brand-primary)', borderColor: 'var(--border-color)', borderRadius: 2, textTransform: 'none', fontWeight: 600 }}
                      >
                        Cambiar
                      </Button>
                      <Tooltip title="Quitar imagen">
                        <IconButton
                          size="small"
                          onClick={quitarEvidencia}
                          aria-label="Quitar imagen"
                          sx={{ color: '#DC2626', bgcolor: '#FEF2F2', border: '1px solid #FECACA', '&:hover': { bgcolor: '#FEE2E2' } }}
                        >
                          <Close fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </>
                ) : (
                  <>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <CloudUpload sx={{ fontSize: 28, color: 'var(--brand-primary)' }} />
                      <Box>
                        <Typography sx={{ fontWeight: 600, color: '#2D3748', fontSize: '0.95rem' }}>
                          Adjunta una foto o captura de tu actividad
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'var(--text-secondary)' }}>
                          Formatos de imagen (JPG, PNG, WEBP) · Máximo 5 MB
                        </Typography>
                      </Box>
                    </Box>

                    <Button
                      component="label"
                      htmlFor="evidencia-imagen"
                      variant="outlined"
                      size="small"
                      startIcon={<AddPhotoAlternate fontSize="small" />}
                      sx={{
                        color: 'var(--brand-primary)',
                        borderColor: 'var(--brand-primary)',
                        '&:hover': { bgcolor: 'rgba(50, 101, 206, 0.06)' },
                        borderRadius: 2,
                        px: 2,
                        py: 0.8,
                        fontWeight: 700,
                        textTransform: 'none'
                      }}
                    >
                      Subir imagen
                    </Button>
                  </>
                )}
              </Box>
            </Grid>
          </Grid>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2, mt: 4 }}>
            <Button
              component={Link}
              to="/dashboard"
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
              Volver al Dashboard
            </Button>

            <Button
              type="submit"
              variant="contained"
              disabled={loading}
              startIcon={<Save />}
              sx={{
                bgcolor: 'var(--brand-primary)',
                '&:hover': { bgcolor: 'var(--brand-primary-hover)' },
                borderRadius: 2.5,
                px: 3.5,
                py: 1.2,
                fontWeight: 700,
                textTransform: 'none',
                boxShadow: '0px 4px 12px rgba(50, 101, 206, 0.25)'
              }}
            >
              {loading ? 'Guardando...' : 'Guardar registro'}
            </Button>
          </Box>
        </form>
      </Card>
    </Box>
  );
}

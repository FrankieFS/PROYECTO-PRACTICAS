import { Box, Typography, Button, Divider, TextField, Dialog, IconButton } from '@mui/material';
import { Close, Image, CheckCircle, Cancel, CalendarMonth, AccessTime } from '@mui/icons-material';
import { API_ORIGIN } from '../services/api';
import { obtenerEstilosEstado } from '../utils/estadoRegistro';
import { formatearFecha } from '../utils/sesion';

// Este componente agrupa mis tres visores superpuestos del supervisor: detalle del registro, imagen y motivo de desaprobación
export default function VisorRegistroSupervisor({
  nombreAlumno,
  registroActivo,
  verImagenAbierta,
  registroParaRechazar,
  motivoRechazo,
  actualizandoId,
  onCerrarDetalle,
  onAbrirImagen,
  onCerrarImagen,
  onAprobar,
  onAbrirRechazo,
  onCerrarRechazo,
  onCambiarMotivo,
  onConfirmarRechazo
}) {
  const estilosActivo = registroActivo ? obtenerEstilosEstado(registroActivo.estado) : null;
  const fechaActiva = formatearFecha(registroActivo?.fecha);

  return (
    <>
      {/* Visor superpuesto del registro seleccionado para leer el escrito completo y acceder a la evidencia */}
      <Dialog
        open={Boolean(registroActivo) && !verImagenAbierta}
        onClose={onCerrarDetalle}
        maxWidth="md"
        fullWidth
        slotProps={{
          backdrop: { sx: { bgcolor: 'rgba(15, 23, 42, 0.78)', backdropFilter: 'blur(4px)' } },
          paper: { sx: { borderRadius: 4, p: { xs: 2.5, sm: 4 }, boxShadow: '0px 24px 60px rgba(15, 23, 42, 0.35)' } }
        }}
      >
        {registroActivo && estilosActivo && (
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2, mb: 2 }}>
              <Box>
                <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1.5, mb: 0.5 }}>
                  <Typography variant="h5" sx={{ fontWeight: 800, color: '#1A202C' }}>
                    Detalle del registro
                  </Typography>
                  <Typography
                    sx={{
                      fontWeight: 800,
                      color: estilosActivo.textoBadge,
                      bgcolor: estilosActivo.fondoBadge,
                      px: 2,
                      py: 0.5,
                      borderRadius: 2,
                      fontSize: '0.8rem',
                      letterSpacing: '0.5px'
                    }}
                  >
                    {estilosActivo.etiqueta}
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ color: 'var(--text-secondary)' }}>
                  Estudiante: <strong>{nombreAlumno}</strong>
                </Typography>
              </Box>

              <IconButton
                aria-label="Cerrar detalle"
                onClick={onCerrarDetalle}
                sx={{ color: '#475569', bgcolor: 'var(--bg-muted)', border: '1px solid var(--border-color)', '&:hover': { bgcolor: '#E2E8F0' } }}
              >
                <Close />
              </IconButton>
            </Box>

            <Divider sx={{ my: 2.5 }} />

            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 3 }}>
              {[
                { etiqueta: 'Fecha de la actividad', valor: fechaActiva, icono: CalendarMonth },
                { etiqueta: 'Horas realizadas', valor: `${registroActivo.horas} ${Number(registroActivo.horas) === 1 ? 'Hora' : 'Horas'}`, icono: AccessTime }
              ].map(({ etiqueta, valor, icono: Icono }) => (
                <Box
                  key={etiqueta}
                  sx={{ flex: '1 1 200px', p: 2, borderRadius: 3, bgcolor: 'var(--bg-muted)', border: '1px solid var(--border-color)' }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.4 }}>
                    <Icono sx={{ fontSize: 18, color: 'var(--brand-primary)' }} />
                    <Typography variant="caption" sx={{ fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
                      {etiqueta}
                    </Typography>
                  </Box>
                  <Typography sx={{ fontWeight: 700, color: '#1A202C' }}>{valor}</Typography>
                </Box>
              ))}
            </Box>

            {/* Aquí muestro el escrito completo de las actividades redactadas por el estudiante */}
            <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#2D3748', mb: 1 }}>
              Actividades realizadas
            </Typography>
            <Box
              sx={{
                p: 2.5,
                borderRadius: 3,
                bgcolor: 'var(--bg-muted)',
                border: '1px solid var(--border-color)',
                maxHeight: '38vh',
                overflowY: 'auto',
                mb: 3
              }}
            >
              <Typography sx={{ color: '#1A202C', lineHeight: 1.7, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                {registroActivo.descripcion}
              </Typography>
            </Box>

            {/* Si el registro ya tiene un motivo de desaprobación guardado, lo muestro también aquí */}
            {estilosActivo.esRechazado && registroActivo.observacion && (
              <Box sx={{ p: 2, borderRadius: 3, bgcolor: '#FEF2F2', border: '1px solid #FECACA', mb: 3 }}>
                <Typography variant="caption" sx={{ display: 'block', fontWeight: 800, color: '#991B1B', mb: 0.4 }}>
                  MOTIVO DE DESAPROBACIÓN
                </Typography>
                <Typography variant="body2" sx={{ color: '#7F1D1D', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                  {registroActivo.observacion}
                </Typography>
              </Box>
            )}

            {/* Dentro del visor coloco el botón para ver la evidencia fotográfica y las acciones de validación */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 2,
                pt: 2,
                borderTop: '1px solid var(--border-color)'
              }}
            >
              {registroActivo.evidenciaUrl ? (
                <Button
                  type="button"
                  variant="outlined"
                  startIcon={<Image />}
                  onClick={onAbrirImagen}
                  sx={{
                    color: 'var(--brand-primary)',
                    borderColor: 'var(--brand-primary)',
                    bgcolor: '#EFF6FF',
                    '&:hover': { bgcolor: '#DBEAFE', borderColor: 'var(--brand-primary-hover)' },
                    borderRadius: 2.5,
                    px: 2.5,
                    py: 0.9,
                    fontWeight: 700,
                    textTransform: 'none'
                  }}
                >
                  Ver evidencia
                </Button>
              ) : (
                <Typography variant="body2" sx={{ color: 'var(--text-secondary)' }}>
                  No se adjuntó evidencia visual en este registro.
                </Typography>
              )}

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
                <Button
                  type="button"
                  variant="contained"
                  startIcon={<CheckCircle />}
                  onClick={() => onAprobar(registroActivo.id)}
                  disabled={estilosActivo.esAprobado || actualizandoId === registroActivo.id}
                  sx={{
                    bgcolor: '#16A34A',
                    '&:hover': { bgcolor: '#15803D' },
                    borderRadius: 2.5,
                    px: 2.2,
                    py: 0.9,
                    fontWeight: 700,
                    textTransform: 'none',
                    '&.Mui-disabled': { bgcolor: '#E2E8F0', color: '#94A3B8' }
                  }}
                >
                  Aprobar
                </Button>

                <Button
                  type="button"
                  variant="outlined"
                  startIcon={<Cancel />}
                  onClick={() => onAbrirRechazo(registroActivo)}
                  disabled={estilosActivo.esRechazado || actualizandoId === registroActivo.id}
                  sx={{
                    color: '#DC2626',
                    borderColor: '#FCA5A5',
                    bgcolor: '#FEF2F2',
                    '&:hover': { bgcolor: '#FEE2E2', borderColor: '#DC2626' },
                    borderRadius: 2.5,
                    px: 2.2,
                    py: 0.9,
                    fontWeight: 700,
                    textTransform: 'none',
                    '&.Mui-disabled': { color: '#94A3B8', borderColor: '#E2E8F0', bgcolor: '#F8FAFC' }
                  }}
                >
                  Desaprobar
                </Button>
              </Box>
            </Box>
          </Box>
        )}
      </Dialog>

      {/* Visor lightbox para ampliar la imagen de evidencia encima de la página al pulsar Ver evidencia */}
      <Dialog
        open={Boolean(registroActivo) && verImagenAbierta}
        onClose={onCerrarImagen}
        maxWidth={false}
        slotProps={{
          backdrop: { sx: { bgcolor: 'rgba(15, 23, 42, 0.9)', backdropFilter: 'blur(4px)' } },
          paper: { sx: { bgcolor: 'transparent', boxShadow: 'none', overflow: 'visible', m: 2, maxWidth: '92vw' } }
        }}
      >
        <Box sx={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <IconButton
            aria-label="Cerrar imagen"
            onClick={onCerrarImagen}
            sx={{
              position: 'fixed',
              top: 20,
              right: 24,
              color: 'white',
              bgcolor: 'rgba(255, 255, 255, 0.16)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.28)' },
              zIndex: 1400
            }}
          >
            <Close />
          </IconButton>

          {registroActivo?.evidenciaUrl && (
            <>
              <Box
                component="img"
                src={`${API_ORIGIN}${registroActivo.evidenciaUrl}`}
                alt={registroActivo.evidenciaNombre || 'Evidencia de actividad'}
                sx={{ maxWidth: '90vw', maxHeight: '80vh', objectFit: 'contain', borderRadius: 3, boxShadow: '0px 20px 50px rgba(0, 0, 0, 0.5)', bgcolor: '#0F172A' }}
              />
              <Box sx={{ mt: 2, px: 2.5, py: 1, borderRadius: 2.5, bgcolor: 'rgba(15, 23, 42, 0.78)', border: '1px solid rgba(255, 255, 255, 0.15)', textAlign: 'center', maxWidth: '85vw' }}>
                <Typography sx={{ color: 'white', fontWeight: 700, fontSize: '0.95rem' }}>
                  {registroActivo.evidenciaNombre || 'Evidencia fotográfica'}
                </Typography>
              </Box>
            </>
          )}
        </Box>
      </Dialog>

      {/* Globo modal para que el supervisor indique el motivo de desaprobación del registro */}
      <Dialog
        open={Boolean(registroParaRechazar)}
        onClose={() => !actualizandoId && onCerrarRechazo()}
        maxWidth="sm"
        fullWidth
        slotProps={{
          backdrop: { sx: { bgcolor: 'rgba(15, 23, 42, 0.78)', backdropFilter: 'blur(4px)' } },
          paper: { sx: { borderRadius: 4, p: { xs: 2.5, sm: 3.5 }, boxShadow: '0px 24px 60px rgba(15, 23, 42, 0.35)' } }
        }}
      >
        <Box component="form" onSubmit={onConfirmarRechazo}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#991B1B' }}>
              Motivo de desaprobación
            </Typography>
            <IconButton aria-label="Cerrar ventana de motivo" onClick={onCerrarRechazo} disabled={Boolean(actualizandoId)} size="small" sx={{ color: '#64748B' }}>
              <Close />
            </IconButton>
          </Box>

          <Typography variant="body2" sx={{ color: 'var(--text-secondary)', mb: 2.5 }}>
            Escribe el motivo por el cual se desaprueba este registro para que el estudiante pueda verlo y corregirlo.
          </Typography>

          <TextField
            label="Observación del supervisor"
            placeholder="Ej: La evidencia no corresponde a la fecha indicada o falta detallar la actividad..."
            value={motivoRechazo}
            onChange={(e) => onCambiarMotivo(e.target.value)}
            required
            fullWidth
            multiline
            minRows={4}
            maxRows={8}
            autoFocus
            sx={{ mb: 3, '& .MuiOutlinedInput-root': { borderRadius: 2.5 } }}
          />

          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1.5 }}>
            <Button
              type="button"
              variant="outlined"
              disabled={Boolean(actualizandoId)}
              onClick={onCerrarRechazo}
              sx={{ color: '#475569', borderColor: 'var(--border-color)', borderRadius: 2.5, textTransform: 'none', fontWeight: 600 }}
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={Boolean(actualizandoId)}
              startIcon={<Cancel />}
              sx={{ bgcolor: '#DC2626', '&:hover': { bgcolor: '#B91C1C' }, borderRadius: 2.5, px: 2.5, fontWeight: 700, textTransform: 'none' }}
            >
              {actualizandoId ? 'Guardando...' : 'Confirmar desaprobación'}
            </Button>
          </Box>
        </Box>
      </Dialog>
    </>
  );
}

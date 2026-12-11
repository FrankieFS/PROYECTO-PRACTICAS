import { Box, Button, IconButton, Tooltip, Typography } from '@mui/material';
import { Delete, PictureAsPdf, CheckCircle, Cancel } from '@mui/icons-material';
import { obtenerEstilosEstado } from '../utils/estadoRegistro';
import { formatearFecha } from '../utils/sesion';

// Este componente me permite renderizar cada registro del historial tanto para alumno como para supervisor
export default function TarjetaRegistro({
  registro,
  variante = 'dashboard',
  onEliminar,
  onGenerarPdf,
  onAprobar,
  onDesaprobar,
  onSeleccionar,
  mostrarEliminar = true,
  eliminando = false,
  actualizando = false
}) {
  const estilos = obtenerEstilosEstado(registro.estado);
  const fechaFormateada = formatearFecha(registro.fecha);
  const esResumen = variante === 'resumen';
  const esInteractiva = Boolean(onSeleccionar);

  return (
    <Box
      onClick={esInteractiva ? () => onSeleccionar(registro) : undefined}
      role={esInteractiva ? 'button' : undefined}
      tabIndex={esInteractiva ? 0 : undefined}
      onKeyDown={
        esInteractiva
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSeleccionar(registro);
              }
            }
          : undefined
      }
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: { xs: 'flex-start', sm: 'center' },
        flexDirection: { xs: 'column', sm: 'row' },
        gap: 2,
        p: esResumen ? 2.5 : 3,
        bgcolor: esResumen ? 'var(--bg-muted)' : 'white',
        borderRadius: esResumen ? 3.5 : 4,
        border: esResumen ? '1px solid var(--border-color)' : 'none',
        borderLeft: `${esResumen ? 6 : 8}px solid ${estilos.borde}`,
        boxShadow: esResumen ? 'none' : '0px 2px 10px rgba(0,0,0,0.03)',
        cursor: esInteractiva ? 'pointer' : 'default',
        transition: esInteractiva ? 'all 0.2s ease-in-out' : 'none',
        ...(esInteractiva && {
          '&:hover': { transform: 'translateY(-2px)', boxShadow: '0px 8px 20px rgba(15, 23, 42, 0.08)' }
        })
      }}
    >
      <Box sx={{ minWidth: 0 }}>
        <Typography sx={{ fontWeight: 700, color: '#2D3748', fontSize: esResumen ? '1.05rem' : '1.1rem', wordBreak: 'break-word' }}>
          {registro.descripcion}
        </Typography>
        <Typography variant="body2" sx={{ color: '#718096', mt: 0.5 }}>
          {fechaFormateada} • {registro.horas} {Number(registro.horas) === 1 ? 'Hora' : 'Horas'}
        </Typography>

        {/* Si el supervisor desaprobó este registro con una observación, la muestro en un globo destacado */}
        {estilos.esRechazado && registro.observacion && (
          <Box sx={{ mt: 1.2, px: 1.8, py: 1, borderRadius: 2.5, bgcolor: '#FEF2F2', border: '1px solid #FECACA' }}>
            <Typography variant="caption" sx={{ display: 'block', fontWeight: 800, color: '#991B1B' }}>
              Motivo de desaprobación:
            </Typography>
            <Typography variant="body2" sx={{ color: '#7F1D1D', wordBreak: 'break-word' }}>
              {registro.observacion}
            </Typography>
          </Box>
        )}
      </Box>

      <Box
        onClick={esInteractiva ? (e) => e.stopPropagation() : undefined}
        sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1.5, flexShrink: 0 }}
      >
        <Typography
          sx={{
            fontWeight: 800,
            color: estilos.textoBadge,
            bgcolor: estilos.fondoBadge,
            px: 2.5,
            py: 0.8,
            borderRadius: 2,
            fontSize: esResumen ? '0.8rem' : '0.85rem',
            letterSpacing: '0.5px'
          }}
        >
          {estilos.etiqueta}
        </Typography>

        {/* Aquí muestro el botón individual para generar PDF, habilitado únicamente cuando el registro está aprobado */}
        {onGenerarPdf && (
          <Tooltip title={estilos.esAprobado ? 'Generar reporte PDF de esta actividad' : 'Disponible solo cuando la actividad esté aprobada'}>
            <span>
              <Button
                type="button"
                variant="contained"
                size="small"
                startIcon={<PictureAsPdf fontSize="small" />}
                onClick={() => onGenerarPdf(registro)}
                disabled={!estilos.esAprobado}
                sx={{
                  bgcolor: 'var(--brand-primary)',
                  '&:hover': { bgcolor: 'var(--brand-primary-hover)' },
                  borderRadius: 2,
                  px: 1.8,
                  py: 0.7,
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  textTransform: 'none',
                  boxShadow: '0px 3px 8px rgba(50, 101, 206, 0.22)',
                  '&.Mui-disabled': { bgcolor: '#E2E8F0', color: '#94A3B8', border: '1px solid #CBD5E1', boxShadow: 'none' }
                }}
              >
                Generar PDF
              </Button>
            </span>
          </Tooltip>
        )}

        {/* En la vista de supervisor muestro las acciones para aprobar o desaprobar cada registro */}
        {onAprobar && (
          <Button
            type="button"
            variant="contained"
            size="small"
            startIcon={<CheckCircle fontSize="small" />}
            onClick={() => onAprobar(registro.id)}
            disabled={estilos.esAprobado || actualizando}
            sx={{
              bgcolor: '#16A34A',
              '&:hover': { bgcolor: '#15803D' },
              borderRadius: 2,
              px: 1.8,
              py: 0.7,
              fontWeight: 700,
              fontSize: '0.8rem',
              textTransform: 'none',
              boxShadow: '0px 3px 8px rgba(22, 163, 74, 0.22)',
              '&.Mui-disabled': { bgcolor: '#E2E8F0', color: '#94A3B8', boxShadow: 'none' }
            }}
          >
            Aprobar
          </Button>
        )}

        {onDesaprobar && (
          <Button
            type="button"
            variant="outlined"
            size="small"
            startIcon={<Cancel fontSize="small" />}
            onClick={() => onDesaprobar(registro.id)}
            disabled={estilos.esRechazado || actualizando}
            sx={{
              color: '#DC2626',
              borderColor: '#FCA5A5',
              bgcolor: '#FEF2F2',
              '&:hover': { bgcolor: '#FEE2E2', borderColor: '#DC2626' },
              borderRadius: 2,
              px: 1.8,
              py: 0.65,
              fontWeight: 700,
              fontSize: '0.8rem',
              textTransform: 'none',
              '&.Mui-disabled': { color: '#94A3B8', borderColor: '#E2E8F0', bgcolor: '#F8FAFC' }
            }}
          >
            Desaprobar
          </Button>
        )}

        {/* Con este botón el alumno puede eliminar un registro mientras no haya sido aprobado todavía */}
        {mostrarEliminar && onEliminar && (
          <Tooltip title={estilos.esAprobado ? 'No se puede eliminar un registro aprobado' : 'Eliminar registro'}>
            <span>
              <IconButton
                aria-label="Eliminar registro"
                onClick={() => onEliminar(registro.id)}
                disabled={estilos.esAprobado || eliminando}
                size="small"
                sx={{
                  color: '#DC2626',
                  bgcolor: '#FEF2F2',
                  border: '1px solid #FECACA',
                  '&:hover': { bgcolor: '#FEE2E2' },
                  '&.Mui-disabled': { color: '#CBD5E1', bgcolor: '#F8FAFC', borderColor: '#E2E8F0' }
                }}
              >
                <Delete fontSize="small" />
              </IconButton>
            </span>
          </Tooltip>
        )}
      </Box>
    </Box>
  );
}

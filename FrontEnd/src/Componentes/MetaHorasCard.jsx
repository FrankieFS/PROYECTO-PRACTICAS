import { useState } from 'react';
import { Box, Typography, Card, Button, LinearProgress, TextField, IconButton, Tooltip } from '@mui/material';
import { EmojiEvents, Edit, Check, Close } from '@mui/icons-material';

// Este componente encapsula mi tarjeta de Meta de Horas, barra progresiva y control de edición
export default function MetaHorasCard({ metaHoras, horasAprobadas, horasPendientes, totalHoras, guardando, onGuardarMeta }) {
  const [editando, setEditando] = useState(false);
  const [metaTemporal, setMetaTemporal] = useState(String(metaHoras));

  const progresoAprobado = Math.min(100, Math.round((horasAprobadas / metaHoras) * 100));
  const progresoTotal = Math.min(100, Math.round((totalHoras / metaHoras) * 100));
  const horasRestantes = Math.max(0, metaHoras - horasAprobadas);

  // Aquí abro el modo de edición con el valor actual de la meta
  const iniciarEdicion = () => {
    setMetaTemporal(String(metaHoras));
    setEditando(true);
  };

  // Este bloque valida y envía la nueva meta para guardarla en PostgreSQL
  const aplicarMeta = async (e) => {
    e.preventDefault();
    const valorNumerico = parseInt(metaTemporal, 10);
    if (isNaN(valorNumerico) || valorNumerico <= 0 || valorNumerico > 2000) {
      alert('Por favor ingresa una cantidad válida de horas entre 1 y 2000.');
      return;
    }

    const ok = await onGuardarMeta(valorNumerico);
    if (ok) setEditando(false);
  };

  return (
    <Card
      sx={{
        mt: 4,
        borderRadius: 5,
        bgcolor: 'white',
        border: '1px solid var(--border-color)',
        boxShadow: '0px 8px 24px rgba(0,0,0,0.05)',
        p: { xs: 3, sm: 4 }
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: { xs: 'flex-start', sm: 'center' },
          justifyContent: 'space-between',
          flexDirection: { xs: 'column', sm: 'row' },
          gap: 2,
          mb: 2.5
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 3,
              bgcolor: '#CFE2FF',
              border: '1px solid #9EC5FE',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            <EmojiEvents sx={{ fontSize: 28, color: '#2563EB' }} />
          </Box>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#1A202C', lineHeight: 1.2 }}>
              Meta de Horas
            </Typography>
            <Typography variant="body2" sx={{ color: 'var(--text-secondary)', mt: 0.3 }}>
              {horasRestantes === 0
                ? '¡Felicidades! Has completado tu meta de horas aprobadas.'
                : `${horasAprobadas} de ${metaHoras} horas aprobadas`}
            </Typography>
          </Box>
        </Box>

        {/* Aquí muestro mi control para editar y aplicar una meta personalizada de horas */}
        <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1.2 }}>
          {editando ? (
            <Box component="form" onSubmit={aplicarMeta} sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
              <TextField
                type="number"
                size="small"
                label="Meta (h)"
                value={metaTemporal}
                onChange={(e) => setMetaTemporal(e.target.value)}
                slotProps={{ htmlInput: { min: 1, max: 2000 } }}
                sx={{ width: 110, '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
              />
              <Button
                type="submit"
                variant="contained"
                size="small"
                disabled={guardando}
                startIcon={<Check fontSize="small" />}
                sx={{
                  bgcolor: 'var(--brand-primary)',
                  '&:hover': { bgcolor: 'var(--brand-primary-hover)' },
                  borderRadius: 2,
                  px: 1.8,
                  py: 0.85,
                  fontWeight: 700,
                  textTransform: 'none'
                }}
              >
                {guardando ? 'Guardando...' : 'Aplicar'}
              </Button>
              <Tooltip title="Cancelar">
                <IconButton
                  size="small"
                  onClick={() => setEditando(false)}
                  aria-label="Cancelar edición de meta"
                  sx={{ color: '#64748B', border: '1px solid var(--border-color)', borderRadius: 2 }}
                >
                  <Close fontSize="small" />
                </IconButton>
              </Tooltip>
            </Box>
          ) : (
            <>
              <Box
                sx={{
                  px: 2,
                  py: 0.65,
                  borderRadius: 2.5,
                  bgcolor: 'var(--bg-muted)',
                  border: '1px solid var(--border-color)',
                  color: '#4A5568',
                  fontWeight: 700,
                  fontSize: '0.85rem'
                }}
              >
                Meta: {metaHoras} h
              </Box>
              <Button
                type="button"
                variant="outlined"
                size="small"
                startIcon={<Edit fontSize="small" />}
                onClick={iniciarEdicion}
                sx={{
                  color: 'var(--brand-primary)',
                  borderColor: 'var(--border-color)',
                  '&:hover': { borderColor: 'var(--brand-primary)', bgcolor: 'rgba(50, 101, 206, 0.04)' },
                  borderRadius: 2,
                  px: 1.6,
                  py: 0.6,
                  fontWeight: 700,
                  textTransform: 'none'
                }}
              >
                Editar
              </Button>
            </>
          )}

          <Box
            sx={{
              px: 2,
              py: 0.65,
              borderRadius: 2.5,
              bgcolor: horasRestantes === 0 ? '#C7F0D3' : '#CFE2FF',
              color: horasRestantes === 0 ? '#14532D' : '#1E3A8A',
              fontWeight: 900,
              fontSize: '0.95rem'
            }}
          >
            {progresoAprobado}%
          </Box>
        </Box>
      </Box>

      {/* Aquí dibujo mi barra de progreso de dos capas: avance pendiente y avance aprobado */}
      <Box sx={{ position: 'relative', height: 14, borderRadius: 999, overflow: 'hidden', bgcolor: '#E2E8F0' }}>
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            width: `${progresoTotal}%`,
            bgcolor: '#93C5FD',
            borderRadius: 999,
            transition: 'width 0.4s ease'
          }}
        />
        <LinearProgress
          variant="determinate"
          value={progresoAprobado}
          aria-label="Progreso de horas aprobadas respecto a la meta"
          sx={{
            height: 14,
            borderRadius: 999,
            bgcolor: 'transparent',
            '& .MuiLinearProgress-bar': {
              borderRadius: 999,
              background: 'linear-gradient(90deg, #2563EB 0%, #16A34A 100%)'
            }
          }}
        />
      </Box>

      {/* Aquí muestro la leyenda con las horas aprobadas, pendientes y restantes para completar mi meta */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, mt: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 2.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#16A34A' }} />
            <Typography variant="body2" sx={{ color: '#4A5568', fontWeight: 600 }}>
              Aprobadas: <strong>{horasAprobadas} h</strong>
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#93C5FD' }} />
            <Typography variant="body2" sx={{ color: '#4A5568', fontWeight: 600 }}>
              Pendientes: <strong>{horasPendientes} h</strong>
            </Typography>
          </Box>
        </Box>

        <Typography variant="body2" sx={{ color: '#1E293B', fontWeight: 700 }}>
          {horasRestantes === 0 ? 'Meta alcanzada' : `Faltan ${horasRestantes} h para la meta`}
        </Typography>
      </Box>
    </Card>
  );
}

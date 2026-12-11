import { Box, Card, Chip, Typography } from '@mui/material';
import { AccountCircle, Email, School, SupervisorAccount } from '@mui/icons-material';
import { obtenerSesion } from '../utils/sesion';

// Este componente reutilizable me permite mostrar el nombre, correo, rol y total de horas del usuario
export default function TarjetaEstudiante({ nombre, correo, totalHoras, rol }) {
  // Aquí determino si debo mostrar los colores y etiqueta de Supervisor o de Alumno
  const sesion = obtenerSesion();
  const esSupervisor = (rol || sesion.rol).toLowerCase() === 'supervisor';
  const etiquetaRol = esSupervisor ? 'Supervisor' : 'Alumno';

  return (
    // Esta tarjeta hereda automáticamente borderRadius, borde y sombra desde mi theme en main.jsx
    <Card
      sx={{
        p: { xs: 3, sm: 3.5 },
        mb: 3,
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
            width: 56,
            height: 56,
            borderRadius: 3,
            bgcolor: esSupervisor ? '#C7F0D3' : '#CFE2FF',
            border: `1px solid ${esSupervisor ? '#86EFAC' : '#9EC5FE'}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}
        >
          <AccountCircle sx={{ fontSize: 34, color: esSupervisor ? '#16A34A' : '#2563EB' }} />
        </Box>

        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1, mb: 0.4 }}>
            <Typography
              variant="caption"
              sx={{
                fontWeight: 700,
                color: esSupervisor ? '#16A34A' : '#2563EB',
                textTransform: 'uppercase',
                letterSpacing: '0.6px'
              }}
            >
              {esSupervisor ? 'Datos del supervisor' : 'Datos del estudiante'}
            </Typography>
            <Chip
              icon={esSupervisor ? <SupervisorAccount /> : <School />}
              label={etiquetaRol}
              size="small"
              sx={{
                height: 22,
                fontSize: '0.72rem',
                fontWeight: 700,
                bgcolor: esSupervisor ? '#C7F0D3' : '#CFE2FF',
                color: esSupervisor ? '#14532D' : '#1E3A8A',
                border: `1px solid ${esSupervisor ? '#86EFAC' : '#9EC5FE'}`,
                '& .MuiChip-icon': { fontSize: 14, color: esSupervisor ? '#16A34A' : '#2563EB' }
              }}
            />
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 800, color: '#1A202C', lineHeight: 1.25 }}>
            {nombre || 'Estudiante'}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, mt: 0.5 }}>
            <Email sx={{ fontSize: 16, color: '#66758a' }} />
            <Typography variant="body2" sx={{ color: 'var(--text-secondary)', wordBreak: 'break-word' }}>
              {correo || 'Sin correo registrado'}
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Si paso totalHoras como prop (como en Resumen o Supervisor), muestro el acumulado a la derecha */}
      {totalHoras !== undefined && (
        <Box
          sx={{
            borderLeft: { xs: 'none', sm: '1px solid var(--border-color)' },
            borderTop: { xs: '1px solid var(--border-color)', sm: 'none' },
            pl: { xs: 0, sm: 3 },
            pt: { xs: 2, sm: 0 },
            width: { xs: '100%', sm: 'auto' },
            minWidth: { sm: 150 }
          }}
        >
          <Typography variant="caption" sx={{ fontWeight: 700, color: 'var(--text-secondary)', display: 'block' }}>
            Total registrado
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 900, color: '#0F172A', lineHeight: 1.2, mt: 0.3 }}>
            {totalHoras} h
          </Typography>
        </Box>
      )}
    </Card>
  );
}

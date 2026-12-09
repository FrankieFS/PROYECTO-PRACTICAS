import { Link } from 'react-router-dom';
import { Box, Typography, Button, Container, Paper } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import LoginIcon from '@mui/icons-material/Login';
import GroupIcon from '@mui/icons-material/Group';

export default function Home() {
  return (
    <Box 
      sx={{ 
        minHeight: '100vh', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        alignItems: 'center',
        bgcolor: 'var(--bg-page)',
        p: 3
      }}
    >
      <Container maxWidth="md">
        <Paper 
          elevation={3} 
          sx={{ 
            p: { xs: 4, md: 8 }, 
            textAlign: 'center', 
            borderRadius: 4,
            borderTop: '8px solid var(--brand-primary)' // Un detalle visual con tu color
          }}
        >
          {/* Ícono de MUI */}
          <SchoolIcon sx={{ fontSize: 80, color: 'var(--brand-primary)', mb: 2 }} />

          <Typography variant="subtitle1" sx={{ fontWeight: 'bold', letterSpacing: 1, color: 'var(--brand-primary)', mb: 1, textTransform: 'uppercase' }}>
            Instituto Superior Tecnológico Liceo Cristiano
          </Typography>

          <Typography variant="h4" component="h1" sx={{ fontWeight: 700, color: 'var(--text-primary)', mb: 3 }}>
            Sistema de Gestión de Horas de Vinculación y Prácticas Preprofesionales
          </Typography>

          <Typography variant="body1" sx={{ color: 'var(--text-secondary)', mb: 5, maxWidth: '600px', mx: 'auto', lineHeight: 1.6 }}>
            Bienvenido a la plataforma oficial para el registro, control y validación de horas de vinculación y prácticas. Administra tu progreso de manera rápida y segura.
          </Typography>

          {/* Botones con MUI */}
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button 
              component={Link} 
              to="/registro" // Boton para registrar usuario
              variant="contained" 
              size="large"
              startIcon={<GroupIcon />}
              sx={{ bgcolor: 'var(--brand-primary)', '&:hover': { bgcolor: 'var(--brand-primary-hover)' }, px: 4, py: 1.5, textTransform: 'none', fontSize: '1rem' }}
            >
              Registrar Usuario
            </Button>

            <Button 
              component={Link} 
              to="/login" // Boton para iniciar sesión
              variant="outlined" 
              size="large"
              startIcon={<LoginIcon />}
              sx={{ color: 'var(--brand-primary)', borderColor: 'var(--brand-primary)', '&:hover': { borderColor: 'var(--brand-primary-hover)', bgcolor: 'rgba(50, 101, 206, 0.04)' }, px: 4, py: 1.5, textTransform: 'none', fontSize: '1rem' }}
            >
              Iniciar Sesión
            </Button>
          </Box>
        </Paper>

        <Typography variant="body2" sx={{ textAlign: 'center', mt: 4, color: 'var(--text-placeholder)' }}>
          © 2026 - Proyecto de Tesis. Todos los derechos reservados.
        </Typography>
      </Container>
    </Box>
  );
}
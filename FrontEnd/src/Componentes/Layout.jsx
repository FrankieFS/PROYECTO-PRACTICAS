import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { AppBar, Box, Button, Chip, Container, Toolbar, Typography } from '@mui/material';
import { Logout, School, SupervisorAccount } from '@mui/icons-material';
import { obtenerSesion } from '../utils/sesion';

// Esta función me ayuda a resaltar en el encabezado la pestaña que tengo abierta actualmente
const estilosNav = ({ isActive }) => ({
  color: 'inherit',
  fontWeight: isActive ? 700 : 400,
  borderBottom: isActive ? '2px solid white' : '2px solid transparent',
  borderRadius: 0,
  textTransform: 'none'
});

export default function Layout() {
  const navigate = useNavigate();
  const { esSupervisor, etiquetaRol } = obtenerSesion();

  // Aquí defino los enlaces del navbar según si la cuenta actual es Supervisor o Alumno
  const enlacesNav = esSupervisor
    ? [
        { to: '/supervisor/inicio', label: 'Inicio' },
        { to: '/perfil', label: 'Mi Perfil' }
      ]
    : [
        { to: '/dashboard', label: 'Dashboard' },
        { to: '/registro-horas', label: 'Registrar Horas' },
        { to: '/resumen-horas', label: 'Resumen' },
        { to: '/perfil', label: 'Mi Perfil' }
      ];

  // Este bloque me permite cerrar la sesión limpiando el localStorage y redirigiendo al login
  const cerrarSesion = () => {
    localStorage.removeItem('usuario');
    localStorage.removeItem('rol');
    navigate('/login');
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Aquí defino mi barra de navegación superior fija con los enlaces según el rol */}
      <AppBar position="sticky" sx={{ bgcolor: 'var(--brand-primary)' }}>
        <Toolbar sx={{ gap: 1 }}>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            Prácticas Preprofesionales
          </Typography>

          {enlacesNav.map(({ to, label }) => (
            <Button key={to} component={NavLink} to={to} style={estilosNav}>
              {label}
            </Button>
          ))}

          <Chip
            icon={esSupervisor ? <SupervisorAccount /> : <School />}
            label={etiquetaRol}
            size="small"
            sx={{
              ml: 1,
              bgcolor: 'rgba(255, 255, 255, 0.16)',
              color: 'white',
              fontWeight: 700,
              border: '1px solid rgba(255, 255, 255, 0.28)',
              '& .MuiChip-icon': { color: 'white' }
            }}
          />

          <Button color="inherit" onClick={cerrarSesion} startIcon={<Logout />} sx={{ ml: 1 }}>
            Salir
          </Button>
        </Toolbar>
      </AppBar>

      {/* En este contenedor renderizo la pantalla activa de cada ruta privada */}
      <Container component="main" sx={{ py: 4, flex: 1 }}>
        <Outlet />
      </Container>

      {/* Este es el pie de página común para todas las vistas internas de mi aplicación */}
      <Box component="footer" sx={{ py: 2, textAlign: 'center', bgcolor: 'var(--bg-soft)', color: 'var(--text-secondary)' }}>
        © 2026 - Sistema de Prácticas Preprofesionales - Tecnológico Liceo Cristiano
      </Box>
    </Box>
  );
}

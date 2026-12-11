import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import NotificacionProvider from './Componentes/NotificacionProvider.jsx';
import './styles.css';
import App from './App.jsx';

// Aquí configuro mi tema global de Material UI: si cambio algo aquí, se refleja automáticamente en toda mi app
const theme = createTheme({
  palette: {
    primary: {
      main: '#3265ce' // Color azul institucional principal usado en botones y encabezados
    },
    background: {
      default: '#f4f7fb' // Color de fondo claro general de todas las pantallas
    }
  },
  typography: {
    fontFamily: "'Inter', system-ui, sans-serif" // Fuente tipográfica global de todo el proyecto
  },
  components: {
    // Estilo base global para TODOS los componentes <Card> de mi proyecto (Dashboard, Meta, Perfil, Resumen, Registro, Supervisor)
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20, // Bordes redondeados uniformes (equivalente a borderRadius: 5 en sx)
          backgroundColor: '#ffffff',
          border: '1px solid var(--border-color)',
          boxShadow: '0px 8px 24px rgba(0, 0, 0, 0.05)'
        }
      }
    },
    // Estilo base global para TODOS los componentes <Button> de Material UI
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none', // Evita que Material UI convierta todos los botones a MAYÚSCULAS
          borderRadius: 10, // Bordes redondeados estándar (equivalente a borderRadius: 2.5 en sx)
          fontWeight: 700
        }
      }
    },
    // Estilo base global para TODOS los campos de texto <TextField> con borde redondeado
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 10 // Equivale a borderRadius: 2.5 en todos mis formularios
        }
      }
    }
  }
});

// En este bloque monto mi aplicación React con el tema de MUI, mi sistema de notificaciones Snackbar y el enrutador
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      {/* CssBaseline me ayuda a normalizar los estilos por defecto del navegador */}
      <CssBaseline />
      {/* NotificacionProvider me permite mostrar alertas tipo Snackbar desde cualquier vista */}
      <NotificacionProvider>
        {/* BrowserRouter me permite navegar entre las distintas pantallas usando <Link> y <Routes> */}
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </NotificacionProvider>
    </ThemeProvider>
  </StrictMode>
);

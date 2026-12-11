import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import './styles.css';
import App from './App.jsx';

// Aquí configuro mi tema global de Material UI con los colores y tipografía de mi proyecto
const theme = createTheme({
  palette: {
    primary: {
      main: '#3265ce'
    },
    background: {
      default: '#f4f7fb'
    }
  },
  typography: {
    fontFamily: "'Inter', system-ui, sans-serif"
  }
});

// En este bloque monto mi aplicación React con el tema de MUI y el enrutador principal
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      {/* CssBaseline me ayuda a normalizar los estilos por defecto del navegador */}
      <CssBaseline />
      {/* BrowserRouter me permite navegar entre las distintas pantallas usando <Link> y <Routes> */}
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>
);

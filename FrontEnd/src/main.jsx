import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'


import { ThemeProvider, createTheme } from '@mui/material/styles'; // Importa los themas de MUI
import CssBaseline from '@mui/material/CssBaseline'; // Para normalizar estilos y aplicar el tema de MUI


import './styles.css'
import App from './App.jsx'

const theme = createTheme({
  palette: {
    primary: {
      main: '#3265ce', // El Azul de la plataforma SGA
    },
    background: {
      default: '#f4f7fb', // Color de fondo de la página
    },
  },
  typography: {
    fontFamily: "'Inter', system-ui, sans-serif",
  },
});


createRoot(document.getElementById("root")).render(
  <StrictMode>
    
    <ThemeProvider theme={theme}>
      <CssBaseline /> {/* CssBaseline reseteará mis estilos por defecto del navegador */}
      
      {/* BrowserRouter me ayudará para que funcionen los <Link> y las rutas */}
      <BrowserRouter>
        <App />
      </BrowserRouter>
      
    </ThemeProvider>
  </StrictMode>
);

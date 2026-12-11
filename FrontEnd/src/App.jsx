import { Routes, Route, Navigate } from 'react-router-dom';
import Inicio from './Paginas/Inicio';
import RegistroHoras from './Paginas/RegistroHoras';
import Perfil from './Paginas/Perfil';
import Resumen from './Paginas/Resumen';
import Registro from './Paginas/Registro';
import Login from './Paginas/Login';
import Layout from './Componentes/Layout';
import Dashboard from './Paginas/Dashboard';
import SupervisorInicio from './Paginas/Supervisor/Inicio';

// Este componente me ayuda a proteger mis rutas privadas verificando si hay un usuario en sesión
const RutaProtegida = ({ children }) => {
  const usuario = localStorage.getItem('usuario');

  if (!usuario) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

// Aquí organizo todas las rutas públicas y privadas de mi aplicación React
function App() {
  return (
    <Routes>
      {/* Estas son mis rutas públicas, visibles sin barra de navegación ni pie de página */}
      <Route path="/" element={<Inicio />} />
      <Route path="/login" element={<Login />} />
      <Route path="/registro" element={<Registro />} />

      {/* Estas son mis rutas privadas, envueltas dentro de mi Layout principal */}
      <Route
        element={
          <RutaProtegida>
            <Layout />
          </RutaProtegida>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/registro-horas" element={<RegistroHoras />} />
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/resumen-horas" element={<Resumen />} />
        <Route path="/supervisor/inicio" element={<SupervisorInicio />} />
      </Route>
    </Routes>
  );
}

export default App;

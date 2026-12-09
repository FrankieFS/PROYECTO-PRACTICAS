import { Routes, Route } from 'react-router-dom';
import Inicio from './Paginas/Inicio';
import RegistroHoras from "./Paginas/RegistroHoras";
import Alumnos from './Paginas/Alumnos';
import Resumen from './Paginas/Resumen';
import Detalle from './Paginas/Detalle';
import Registro from "./Paginas/Registro";
import Login from "./Paginas/Login";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/registro-horas" element={<RegistroHoras />} />
      <Route path="/alumnos-supervisores" element={<Alumnos />} />
      <Route path="/resumen-horas" element={<Resumen />} />
      <Route path="/detalle-registro" element={<Detalle />} />
      <Route path="/registro" element={<Registro />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  )
}

export default App
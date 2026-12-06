import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Inicio from './Paginas/Inicio';
import Alumnos from './Paginas/Alumnos';
import Resumen from './Paginas/Resumen';
import Detalle from './Paginas/Detalle';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/alumnos-supervisores" element={<Alumnos />} />
        <Route path="/resumen-horas" element={<Resumen />} />
        <Route path="/detalle-registro" element={<Detalle />} />
      </Routes>
    </Router>
  )
}

export default App
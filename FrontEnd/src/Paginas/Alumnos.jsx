import { Link } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';

export default function Alumnos() {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [tipo, setTipo] = useState('');

  const registrarPersona = async (e) => {
    e.preventDefault();
    try {
      // Como en tu backend tienes rutas separadas, dependiendo del tipo lo mandamos a una u otra
      const endpoint = tipo === 'alumno' ? 'usuarios' : 'supervisores';
      
      // NOTA: Tu backend requiere fecha_nacimiento y apellido según Prisma, 
      // aquí mando datos de prueba para que no falle si tu backend los exige.
      await axios.post(`http://localhost:3000/api/${endpoint}`, {
        nombre: nombre,
        apellido: 'ApellidoPrueba', 
        correo: correo,
        fecha_nacimiento: '2000-01-01'
      });

      alert(`${tipo === 'alumno' ? 'Alumno' : 'Supervisor'} registrado con éxito en la base de datos`);
      setNombre(''); setCorreo(''); setTipo('');
    } catch (error) {
      console.error(error);
      alert('Error al registrar. Revisa la consola.');
    }
  };

  return (
    <main className="page-container">
      <header className="page-header">
        <h1 className="page-title">Alumnos y supervisores</h1>
        <p className="page-subtitle">Registra personas y revisa quién ya está en el sistema.</p>
      </header>

      <nav className="page-nav">
        <Link to="/" className="nav-link">Registro de horas</Link>
        <Link to="/alumnos-supervisores" className="nav-link nav-link--active">Alumnos y supervisores</Link>
      </nav>

      <form className="card card--spaced" onSubmit={registrarPersona}>
        <h2 className="card-title">Registrar persona</h2>

        <div className="field-group">
          <label className="field-label">Nombre</label>
          <input 
            type="text" 
            className="field-input" 
            placeholder="Escribir nombre completo"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />
        </div>

        <div className="field-group">
          <label className="field-label">Correo</label>
          <input 
            type="email" 
            className="field-input" 
            placeholder="nombre@institucion.edu.ec"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            required
          />
        </div>

        <div className="field-group">
          <label className="field-label">Tipo de usuario</label>
          <div className="select-wrapper">
            <select 
              className="field-select" 
              value={tipo} 
              onChange={(e) => setTipo(e.target.value)}
              required
            >
              <option value="" disabled hidden>Alumno / Supervisor</option>
              <option value="alumno">Alumno</option>
              <option value="supervisor">Supervisor</option>
            </select>
          </div>
        </div>

        <button type="submit" className="btn btn--primary btn--lg-radius">Registrar</button>
      </form>
    </main>
  );
}
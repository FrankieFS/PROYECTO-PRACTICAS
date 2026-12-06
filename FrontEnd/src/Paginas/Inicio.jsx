import { Link } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';

export default function Inicio() {
  // Estados para el formulario de horas
  const [fecha, setFecha] = useState('20 / 10 / 2026');
  const [horas, setHoras] = useState('4');
  const [actividades, setActividades] = useState('Apoyo en la preparación de recursos digitales...');

  const guardarRegistro = async (e) => {
    e.preventDefault();
    // Aquí conectarías con tu backend real cuando crees la ruta
    console.log('Guardando:', { fecha, horas, actividades });
    alert('Simulación: Registro guardado en consola');
  };

  return (
    <main className="page-container page-container--home">
      <header className="page-header">
        <h1 className="page-title">Registro de horas</h1>
        <p className="page-subtitle">Vinculación y prácticas preprofesionales</p>
      </header>

      <nav className="page-nav">
        <Link to="/" className="nav-link nav-link--active">Registro de horas</Link>
        <Link to="/alumnos-supervisores" className="nav-link">Alumnos y supervisores</Link>
      </nav>

      <section className="content-stack">
        <form className="card" onSubmit={guardarRegistro}>
          <h2 className="card-title">Nuevo registro</h2>

          <div className="form-fields">
            <div className="form-row">
              <div className="field-group field-group--grow">
                <label className="field-label">Fecha de la actividad</label>
                <input 
                  type="text" 
                  className="field-input" 
                  value={fecha} 
                  onChange={(e) => setFecha(e.target.value)} 
                />
              </div>
              <div className="field-group field-group--hours">
                <label className="field-label">Horas realizadas</label>
                <input 
                  type="number" 
                  className="field-input" 
                  value={horas} 
                  onChange={(e) => setHoras(e.target.value)} 
                />
              </div>
            </div>

            <div className="field-group">
              <label className="field-label">Actividades realizadas</label>
              <textarea 
                className="field-textarea" 
                value={actividades}
                onChange={(e) => setActividades(e.target.value)}
              ></textarea>
            </div>
          </div>

          <div className="form-actions">
            <p className="helper-note">Datos de ejemplo. Prototipo sin funcionalidades.</p>
            <button type="submit" className="btn btn--primary">Guardar registro</button>
          </div>
        </form>

        <section className="card">
          <h2 className="card-title">Datos del estudiante</h2>
          <div className="student-info">
            <p className="student-name">Fierro Suárez Franklin Estuardo</p>
            <p className="student-email">franklin.fierro@tecnologicoliceocristiano.edu.ec</p>
          </div>
          <Link to="/resumen-horas" className="btn btn--primary">Generar reporte PDF</Link>
        </section>

        <section className="card">
          <h2 className="card-title">Registros de ejemplo</h2>
          <div className="data-table">
            <div className="table-row table-row--records table-row--header">
              <span>Fecha</span>
              <span>Horas</span>
              <span>Actividad</span>
            </div>
            {/* Usamos Link en lugar de <a> para que no recargue la página */}
            <Link to="/detalle-registro" className="table-row table-row--records">
              <span>20 / 10 / 2026</span>
              <span>4</span>
              <span>Preparación de recursos digitales para taller comunitario</span>
            </Link>
            <Link to="/detalle-registro" className="table-row table-row--records table-row--last">
              <span>18 / 10 / 2026</span>
              <span>6</span>
              <span>Apoyo en diseño de materiales de difusión</span>
            </Link>
          </div>
          <div className="table-total">
            <span>Total registrado</span>
            <span>18 h</span>
          </div>
        </section>
      </section>
    </main>
  );
}
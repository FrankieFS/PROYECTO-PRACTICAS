import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Inicio() {
  // 1. Estados para el formulario
  const [fecha, setFecha] = useState(new Date().toISOString().split('T')[0]);
  const [horas, setHoras] = useState('4');
  const [actividades, setActividades] = useState('');

  // 2. Estados para la lista y la carga
  const [registros, setRegistros] = useState([]);
  const [loading, setLoading] = useState(false);

  // ⚠️ ID del alumno (Hardcodeado para probar, ID 1)
  const USUARIO_ID = 1;

  // 3. Función para traer los registros del backend
  const cargarRegistros = async () => {
    try {
      const respuesta = await axios.get(`http://localhost:3000/api/registros/usuario/${USUARIO_ID}`);
      setRegistros(respuesta.data);
    } catch (error) {
      console.error('Error al cargar registros:', error);
    }
  };

  // 4. Cargar los registros apenas se abre la página
  useEffect(() => {
    cargarRegistros();
  }, []);

  // 5. Función para guardar en la base de datos
  const guardarRegistro = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post('http://localhost:3000/api/registros', {
        fecha: fecha,
        horas: horas,
        descripcion: actividades,
        usuarioId: USUARIO_ID
      });

      alert('¡Registro guardado con éxito en PostgreSQL!');

      // Limpiamos el formulario
      setActividades('');
      setHoras('');

      // Volvemos a cargar la tabla para ver el nuevo registro
      cargarRegistros();
    } catch (error) {
      console.error(error);
      alert('Error al guardar. Revisa la consola.');
    } finally {
      setLoading(false);
    }
  };

  // 6. Calcular el total de horas reales
  const totalHoras = registros.reduce((total, reg) => total + reg.horas, 0);

  return (
    <main className="page-container page-container--home">
      <header className="page-header">
        <h1 className="page-title">Registro de horas</h1>
        <p className="page-subtitle">Vinculación y prácticas preprofesionales</p>
      </header>

      <nav className="page-nav">
        <Link to="/" className="nav-link">Volver al Inicio</Link>
        <Link to="/registro-horas" className="nav-link nav-link--active">Registro de horas</Link>
        <Link to="/alumnos-supervisores" className="nav-link">Alumnos y supervisores</Link>
      </nav>

      <section className="content-stack">
        {/* FORMULARIO */}
        <form className="card" onSubmit={guardarRegistro}>
          <h2 className="card-title">Nuevo registro</h2>

          <div className="form-fields">
            <div className="form-row">
              <div className="field-group field-group--grow">
                <label className="field-label">Fecha de la actividad</label>
                <input
                  type="date"
                  className="field-input"
                  value={fecha}
                  onChange={(e) => setFecha(e.target.value)}
                  required
                />
              </div>
              <div className="field-group field-group--hours">
                <label className="field-label">Horas realizadas</label>
                <input
                  type="number"
                  min="1"
                  max="24"
                  className="field-input"
                  value={horas}
                  onChange={(e) => setHoras(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="field-group">
              <label className="field-label">Actividades realizadas</label>
              <textarea
                className="field-textarea"
                value={actividades}
                onChange={(e) => setActividades(e.target.value)}
                required
              ></textarea>
            </div>
          </div>

          <div className="form-actions">
            <p className="helper-note">Los datos se guardan en la base de datos real.</p>
            <button type="submit" className="btn btn--primary" disabled={loading}>
              {loading ? 'Guardando...' : 'Guardar registro'}
            </button>
          </div>
        </form>

        {/* DATOS DEL ESTUDIANTE */}
        <section className="card">
          <h2 className="card-title">Datos del estudiante</h2>
          <div className="student-info">
            <p className="student-name">Fierro Suárez Franklin Estuardo</p>
            <p className="student-email">franklin.fierro@tecnologicoliceocristiano.edu.ec</p>
          </div>
          <Link to="/resumen-horas" className="btn btn--primary">Generar reporte PDF</Link>
        </section>

        {/* TABLA DINÁMICA (Sin datos quemados) */}
        <section className="card">
          <h2 className="card-title">Registros guardados</h2>

          <div className="data-table">
            <div className="table-row table-row--records table-row--header">
              <span>Fecha</span>
              <span>Horas</span>
              <span>Actividad</span>
            </div>

            {/* Si la base de datos está vacía, mostramos un mensaje */}
            {registros.length === 0 ? (
              <p style={{ padding: '12px 0', color: '#66758a' }}>No hay registros guardados aún.</p>
            ) : (
              // Si hay registros, los mostramos uno por uno
              registros.map((reg) => (
                <Link key={reg.id} to="/detalle-registro" className="table-row table-row--records">
                  <span>{new Date(reg.fecha).toLocaleDateString('es-ES')}</span>
                  <span>{reg.horas}</span>
                  <span>{reg.descripcion}</span>
                </Link>
              ))
            )}
          </div>

          <div className="table-total">
            <span>Total registrado</span>
            <span>{totalHoras} h</span>
          </div>
        </section>

        <aside className="reminder-box">
          <p>Recuerda registrar tus horas</p>
        </aside>
      </section>
    </main>
  );
}
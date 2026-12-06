import { Link } from 'react-router-dom';

export default function Detalle() {
  return (
    <main className="page-container">
      <header className="page-header">
        <h1 className="page-title">Detalle del registro</h1>
        <p className="page-subtitle">Vinculación y prácticas preprofesionales</p>
      </header>

      <nav className="page-nav">
        <Link to="/" className="nav-link nav-link--active">Registro de horas</Link>
        <Link to="/alumnos-supervisores" className="nav-link">Alumnos y supervisores</Link>
      </nav>

      <Link to="/" className="back-link" style={{ marginBottom: '20px', display: 'inline-block' }}>
        ← Volver al registro de horas
      </Link>

      <section className="card card--detail">
        <h2 className="card-title">Registro de horas</h2>

        <div className="student-info">
          <span className="student-label">Estudiante</span>
          <p className="student-name">Fierro Suárez Franklin Estuardo</p>
          <p className="student-email">franklin.fierro@tecnologicoliceocristiano.edu.ec</p>
        </div>

        <div className="detail-section-split">
          <div className="detail-col">
            <span className="student-label">Fecha de la actividad</span>
            <p className="detail-value">20 / 10 / 2026</p>
          </div>
          <div className="detail-col">
            <span className="student-label">Horas realizadas</span>
            <p className="detail-value">4 h</p>
          </div>
        </div>

        <div className="field-group">
          <span className="student-label">Actividades realizadas</span>
          <p className="detail-description">
            Apoyo en la preparación de recursos digitales para el próximo taller comunitario.
          </p>
        </div>
      </section>
    </main>
  );
}
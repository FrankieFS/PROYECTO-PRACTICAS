import { Link } from 'react-router-dom';

export default function Resumen() {
  return (
    <main className="page-container">
      <header className="page-header">
        <h1 className="page-title">Resumen de horas</h1>
        <p className="page-subtitle">Vinculación y prácticas preprofesionales</p>
      </header>

      <nav className="page-nav">
        <Link to="/" className="nav-link nav-link--active">Registro de horas</Link>
        <Link to="/alumnos-supervisores" className="nav-link">Alumnos y supervisores</Link>
      </nav>

      <section className="card summary-banner">
        <div className="student-info summary-banner__student">
          <span className="student-label">Estudiante</span>
          <p className="student-name">Fierro Suárez Franklin Estuardo</p>
        </div>
        <div className="summary-banner__total">
          <span className="student-label">Total registrado</span>
          <p className="summary-total-value">18 h</p>
        </div>
      </section>

      <section className="card card--detail">
        <div className="card-header-row">
          <h2 className="card-title">Registros de horas</h2>
          <button className="btn btn--primary">Generar reporte PDF</button>
        </div>

        <div className="data-table">
          <div className="table-row table-row--records-summary table-row--header">
            <span>Fecha</span>
            <span>Horas</span>
            <span>Actividad</span>
          </div>
          <Link to="/detalle-registro" className="table-row table-row--records-summary">
            <span>20 / 10 / 2026</span>
            <span>4 h</span>
            <span>Preparación de recursos digitales para taller comunitario</span>
          </Link>
          <Link to="/detalle-registro" className="table-row table-row--records-summary">
            <span>18 / 10 / 2026</span>
            <span>6 h</span>
            <span>Apoyo en diseño de materiales de difusión</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
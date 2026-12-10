import { useState } from "react";
import { useAuth } from "../hooks/useAuth";

function NavbarAdmin({ pestanaActiva, setPestanaActiva, onSalir }) {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const { user } = useAuth();

  const alternarMenu = () => setMenuAbierto(!menuAbierto);
  const cerrarMenu = () => setMenuAbierto(false);

  return (
    <nav className="navbar navbar-expand-lg shadow-sm bg-white border-bottom px-3 px-md-4 py-2 mb-4 sticky-top">
      <div className="container-fluid d-flex justify-content-between align-items-center">
        {/* LOGO INSTITUCIONAL */}
        <div className="d-flex align-items-center gap-2 gap-md-3">
          <div className="brand-circle rounded-circle d-flex justify-content-center align-items-center text-center text-white flex-shrink-0">
            <div>
              La mesa de <br /> mamá <br />
              <span className="brand-circle-sub">RESTAURANT</span>
            </div>
          </div>
          <div className="brand-line">
            <span className="fw-bold fs-6 fs-md-5 d-block text-verde font-serif-italic">
              La mesa de
            </span>
            <span className="fw-bold fs-6 fs-md-5 d-block text-dorado font-serif-italic">
              mamá
            </span>
          </div>
        </div>

        {/* BOTÓN HAMBURGUESA */}
        <button
          className="navbar-toggler border-0 shadow-none p-1"
          type="button"
          onClick={alternarMenu}
          aria-label="Alternar navegación"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* CONTENEDOR COLAPSABLE */}
        <div
          className={`collapse navbar-collapse ${
            menuAbierto ? "show" : ""
          } justify-content-between mt-3 mt-lg-0`}
        >
          {/* PESTAÑAS CENTRALES */}
          <div className="d-flex flex-column flex-lg-row gap-2 gap-lg-3 my-2 my-lg-0 mx-auto text-center">
            <button
              className={`btn fw-bold p-2 px-3 text-start text-lg-center nav-tab-admin ${
                pestanaActiva === "resumen" ? "activa" : ""
              }`}
              onClick={() => {
                setPestanaActiva("resumen");
                cerrarMenu();
              }}
            >
              Resumen de hoy
            </button>
            <button
              className={`btn fw-bold p-2 px-3 text-start text-lg-center nav-tab-admin ${
                pestanaActiva === "calendario" ? "activa" : ""
              }`}
              onClick={() => {
                setPestanaActiva("calendario");
                cerrarMenu();
              }}
            >
              Calendario / Mesas
            </button>
          </div>

          {/* PERFIL Y BOTÓN SALIR */}
          <div className="d-flex flex-column flex-lg-row align-items-start align-items-lg-center gap-3 pt-2 pt-lg-0 border-top border-lg-0">
            <span className="fw-semibold small text-verde">
              👤 {user?.nombre || "Valeria"} ({user?.rol || "admin"})
            </span>
            <button
              className="btn fw-bold px-4 py-1 rounded-pill w-100 w-lg-auto btn-salir-admin"
              onClick={() => {
                cerrarMenu();
                onSalir();
              }}
            >
              Salir
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default NavbarAdmin;

import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

function NavbarCliente() {
  const [menuAbierto, setMenuAbierto] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const alternarMenu = () => setMenuAbierto(!menuAbierto);
  const cerrarMenu = () => setMenuAbierto(false);

  const irAInicio = () => {
    navigate("/", { state: { paso: 0 } });
    cerrarMenu();
  };

  const irAReservar = () => {
    navigate("/", { state: { paso: 1 } });
    cerrarMenu();
  };

  const irALogin = () => {
    navigate("/login");
    cerrarMenu();
  };

  const irAAdmin = () => {
    navigate("/admin");
    cerrarMenu();
  };

  const manejarCerrarSesion = () => {
    logout();
    cerrarMenu();
    navigate("/", { state: { paso: 0 } });
  };

  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom shadow-sm px-3 px-md-4 py-2 mb-4 sticky-top">
      <div className="container-fluid container-lg">
        {/* LOGO */}
        <div
          className="d-flex align-items-center gap-2 gap-md-3 cursor-pointer"
          onClick={irAInicio}
        >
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
          aria-label="Abrir menú"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* CONTENEDOR COLAPSABLE */}
        <div
          className={`collapse navbar-collapse ${
            menuAbierto ? "show" : ""
          } justify-content-between mt-3 mt-lg-0`}
        >
          <div className="navbar-nav mx-auto gap-2 gap-lg-4 text-center my-2 my-lg-0">
            <button
              className={`btn fw-semibold ${
                location.pathname === "/"
                  ? "text-danger border-bottom border-danger rounded-0"
                  : "text-dark"
              } bg-transparent border-0 py-2`}
              onClick={irAInicio}
            >
              Inicio
            </button>
            <button
              className="btn fw-semibold text-dark bg-transparent border-0 py-2"
              onClick={irAReservar}
            >
              Reservas
            </button>
            <button
              className={`btn fw-semibold ${
                location.pathname === "/login" || location.pathname === "/admin"
                  ? "text-danger border-bottom border-danger rounded-0"
                  : "text-dark"
              } bg-transparent border-0 py-2`}
              onClick={irAAdmin}
            >
              Administrador
            </button>
          </div>

          <div className="d-flex flex-column flex-lg-row align-items-center gap-3 pt-2 pt-lg-0 border-top border-lg-0">
            {user ? (
              <>
                <span className="fw-semibold text-verde small text-nowrap">
                  👤 {user.nombre} ({user.rol})
                </span>
                <button
                  type="button"
                  className="btn fw-bold px-3 py-1 rounded-pill btn-salir-admin"
                  onClick={manejarCerrarSesion}
                >
                  Salir
                </button>
              </>
            ) : (
              <span
                className="fw-semibold text-dark small text-nowrap cursor-pointer"
                onClick={irALogin}
              >
                👤 Iniciar Sesión
              </span>
            )}
            <button
              className="btn btn-dorado px-4 py-2 rounded-3 shadow-sm w-100 w-lg-auto"
              onClick={irAReservar}
            >
              Reservar mesa
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default NavbarCliente;

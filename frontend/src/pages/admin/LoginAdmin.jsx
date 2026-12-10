import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

function LoginAdmin() {
  const [correo, setCorreo] = useState("ana@ejemplo.com");
  const [password, setPassword] = useState("12345678");
  const [recordarme, setRecordarme] = useState(true);
  const [error, setError] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const rutaSolicitada = location.state?.from;

  const handleSubmit = (e) => {
    e.preventDefault();
    const usuarioAutenticado = login(correo, password);

    if (usuarioAutenticado) {
      setError("");
      if (usuarioAutenticado.rol === "admin") {
        navigate("/admin", { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    } else {
      setError("Correo o contraseña incorrectos.");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center py-5">
      <div className="card border-0 shadow-lg overflow-hidden w-100 login-card">
        <div className="row g-0 align-items-stretch">
          {/* Columna Izquierda: Logo institucional */}
          <div className="col-md-6 p-4 d-flex justify-content-center align-items-center">
            <div className="w-100 h-100 d-flex flex-column justify-content-center align-items-center text-center p-5 rounded-4 shadow-sm login-brand-panel">
              <div className="mb-3 text-warning fs-1">🍽️</div>
              <h1 className="fw-bold mb-0 text-white login-title-main">
                La mesa de
              </h1>
              <h1 className="mb-3 login-title-accent">mamá</h1>
              <small className="text-uppercase login-subtitle">
                RESTAURANTE
              </small>
            </div>
          </div>

          {/* Columna Derecha: Formulario */}
          <div className="col-md-6 p-4 p-md-5 d-flex flex-column justify-content-center">
            {rutaSolicitada && (
              <div className="alert alert-warning py-2 small text-center">
                Inicia sesión para acceder a <strong>{rutaSolicitada}</strong>.
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label small text-muted fw-semibold mb-1">
                  Correo electrónico
                </label>
                <input
                  type="email"
                  className="form-control py-2 px-3 rounded-3 login-input"
                  placeholder="ana@ejemplo.com"
                  required
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label small text-muted fw-semibold mb-1">
                  Contraseña
                </label>
                <input
                  type="password"
                  className="form-control py-2 px-3 rounded-3 login-input"
                  placeholder="Escribe tu contraseña"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              {error && (
                <div className="alert alert-danger py-2 small text-center">
                  {error}
                </div>
              )}

              <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="checkRecordarme"
                    checked={recordarme}
                    onChange={(e) => setRecordarme(e.target.checked)}
                  />
                  <label
                    className="form-check-label small text-muted"
                    htmlFor="checkRecordarme"
                  >
                    Recordarme
                  </label>
                </div>
                <span className="small text-muted cursor-pointer">
                  ¿Olvidaste tu contraseña?
                </span>
              </div>

              <button
                type="submit"
                className="btn btn-verde w-100 py-2 fw-bold shadow-sm rounded-3 mb-3"
              >
                Iniciar sesión
              </button>

              <div className="text-center">
                <button
                  type="button"
                  className="btn btn-link p-0 text-muted small text-decoration-none"
                  onClick={() => navigate("/")}
                >
                  Volver al inicio
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginAdmin;

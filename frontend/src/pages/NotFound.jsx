import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <div className="container text-center py-5">
      <h1 className="display-1 fw-bold text-verde">404</h1>
      <h3 className="mb-3">Página no encontrada</h3>
      <p className="text-muted mb-4">
        La ruta que buscas no existe en La mesa de mamá.
      </p>
      <Link to="/" className="btn btn-dorado px-4 py-2 rounded-3">
        Volver al inicio
      </Link>
    </div>
  );
}

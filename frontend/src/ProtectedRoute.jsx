import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./hooks/useAuth";

export function ProtectedRoute({ children, allowedRoles = [] }) {
  const { user } = useAuth();
  const location = useLocation();

  // 1. Comprobar si existe una sesión activa
  if (!user) {
    return (
      <Navigate to="/login" state={{ from: location.pathname }} replace />
    );
  }

  // 2. Comprobar si el rol del usuario tiene permiso para esta ruta
  if (allowedRoles.length > 0 && !allowedRoles.includes(user.rol)) {
    return (
      <Navigate
        to="/"
        state={{
          accesoDenegado: `Acceso denegado: el rol "${user.rol}" no tiene permisos para ingresar al panel de administración.`,
        }}
        replace
      />
    );
  }

  // 3. Si cumple autenticación y rol, renderizar la vista protegida
  return children;
}

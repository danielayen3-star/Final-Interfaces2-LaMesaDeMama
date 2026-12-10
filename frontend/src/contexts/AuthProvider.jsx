import { useState } from "react";
import { AuthContext } from "./AuthContext";
import { users } from "../data/users";

export function AuthProvider({ children }) {
  // Guarda los datos del usuario autenticado (sin contraseña)
  const [user, setUser] = useState(null);

  // Verifica credenciales y devuelve el usuario autenticado (o null si falla)
  const login = (correo, password) => {
    const usuarioEncontrado = users.find(
      (u) => u.correo === correo && u.password === password,
    );

    if (!usuarioEncontrado) {
      return null;
    }

    const usuarioAutenticado = {
      id: usuarioEncontrado.id,
      nombre: usuarioEncontrado.nombre,
      correo: usuarioEncontrado.correo,
      rol: usuarioEncontrado.rol,
    };

    setUser(usuarioAutenticado);
    return usuarioAutenticado;
  };

  // Cierra la sesión actual
  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

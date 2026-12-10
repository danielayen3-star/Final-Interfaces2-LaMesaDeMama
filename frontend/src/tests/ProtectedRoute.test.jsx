import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { describe, it, expect, vi } from "vitest";
import { AuthContext } from "../contexts/AuthContext";
import { ProtectedRoute } from "../ProtectedRoute";

function renderConUsuario(user, allowedRoles = ["admin"]) {
  return render(
    <AuthContext.Provider value={{ user, login: vi.fn(), logout: vi.fn() }}>
      <MemoryRouter initialEntries={["/admin"]}>
        <Routes>
          <Route path="/" element={<div>Vista Cliente</div>} />
          <Route path="/login" element={<div>Vista Login</div>} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={allowedRoles}>
                <div>Panel Admin</div>
              </ProtectedRoute>
            }
          />
        </Routes>
      </MemoryRouter>
    </AuthContext.Provider>,
  );
}

describe("Componente ProtectedRoute (Roles y rutas protegidas)", () => {
  it("redirige a /login cuando no hay sesión activa", () => {
    renderConUsuario(null);
    expect(screen.getByText("Vista Login")).toBeInTheDocument();
  });

  it("redirige a / cuando el usuario tiene rol cliente y no admin", () => {
    renderConUsuario({ id: 2, nombre: "Carlos", rol: "cliente" });
    expect(screen.getByText("Vista Cliente")).toBeInTheDocument();
  });

  it("permite el acceso cuando el usuario tiene rol admin", () => {
    renderConUsuario({ id: 1, nombre: "Valeria", rol: "admin" });
    expect(screen.getByText("Panel Admin")).toBeInTheDocument();
  });
});

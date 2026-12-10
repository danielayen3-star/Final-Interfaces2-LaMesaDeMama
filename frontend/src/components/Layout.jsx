import { Outlet } from "react-router-dom";
import NavbarCliente from "./NavbarCliente";

export function Layout() {
  return (
    <div className="app-layout-cliente">
      <NavbarCliente />
      <main>
        <Outlet />
      </main>
    </div>
  );
}

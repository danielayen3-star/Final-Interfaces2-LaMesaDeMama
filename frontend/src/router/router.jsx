import { createBrowserRouter } from "react-router-dom";
import { Layout } from "../components/Layout";
import HomeCliente from "../pages/clientes/HomeCliente";
import LoginAdmin from "../pages/admin/LoginAdmin";
import DashboardAdmin from "../pages/admin/DashboardAdmin";
import { NotFound } from "../pages/NotFound";
import { ProtectedRoute } from "../ProtectedRoute";
import { reservasLoader } from "../services/loaders/reservasLoader";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        loader: reservasLoader,
        element: <HomeCliente />,
      },
      {
        path: "login",
        element: <LoginAdmin />,
      },
    ],
  },
  {
    path: "/admin",
    loader: reservasLoader,
    element: (
      <ProtectedRoute allowedRoles={["admin"]}>
        <DashboardAdmin />
      </ProtectedRoute>
    ),
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

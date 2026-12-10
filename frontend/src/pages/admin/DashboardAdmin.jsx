import { useState, useEffect, useMemo, useCallback } from "react";
import { useLoaderData, useNavigate } from "react-router-dom";
import NavbarAdmin from "../../components/NavbarAdmin";
import ModalReservaManual from "../../components/ModalReservaManual";
import { useAuth } from "../../hooks/useAuth";
import { reservasLoader } from "../../services/loaders/reservasLoader";
import {
  crearReservaAPI,
  editarReservaAPI,
  cambiarEstadoAPI,
  eliminarReservaAPI,
} from "../../services/actions/reservasActions";
import { mesasBase } from "../../data/mesas";

const mesas = mesasBase.map((m) => m.id);
const horas = ["19:00", "19:30", "20:00", "20:30", "21:00", "21:30"];
const opcionesPersonas = [
  "1 persona",
  "2 personas",
  "3 personas",
  "4 personas",
  "5 personas",
  "6 personas",
];

function DashboardAdmin() {
  const reservasIniciales = useLoaderData();
  const [reservas, setReservas] = useState(reservasIniciales || []);

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [pestanaActiva, setPestanaActiva] = useState("resumen");
  const [fechaFiltro, setFechaFiltro] = useState("2026-10-26");
  const [mostrarModal, setMostrarModal] = useState(false);
  const [error, setError] = useState("");
  const [reservaEditando, setReservaEditando] = useState(null);

  const [form, setForm] = useState({
    cliente: "",
    celular: "",
    fechaHora: "",
    mesa: "Mesa 01",
    personas: "1 persona",
    notas: "",
  });

  useEffect(() => {
    if (error) {
      const temporizador = setTimeout(() => setError(""), 4000);
      return () => clearTimeout(temporizador);
    }
  }, [error]);

  const recargarReservas = useCallback(async () => {
    const data = await reservasLoader();
    setReservas(data);
  }, []);

  const cerrarSesion = useCallback(() => {
    logout();
    navigate("/");
  }, [logout, navigate]);

  const alternarEstado = useCallback(
    async (id) => {
      try {
        await cambiarEstadoAPI(id);
        await recargarReservas();
      } catch (err) {
        console.error(err);
      }
    },
    [recargarReservas],
  );

  const eliminarReserva = useCallback(
    async (id, cliente) => {
      const confirmar = window.confirm(
        `¿Seguro que deseas eliminar la reserva de ${cliente}?`,
      );
      if (!confirmar) return;

      try {
        await eliminarReservaAPI(id);
        await recargarReservas();
      } catch (err) {
        console.error(err);
      }
    },
    [recargarReservas],
  );

  const abrirModalNueva = () => {
    setReservaEditando(null);
    setError("");
    setForm({
      cliente: "",
      celular: "",
      fechaHora: `${fechaFiltro}T19:00`,
      mesa: "Mesa 01",
      personas: "1 persona",
      notas: "",
    });
    setMostrarModal(true);
  };

  const abrirModalEdicion = (reserva) => {
    setReservaEditando(reserva.id);
    setError("");
    setForm({
      cliente: reserva.cliente,
      celular: reserva.celular,
      fechaHora: `${reserva.fecha}T${reserva.hora}`,
      mesa: reserva.mesa,
      personas: `${reserva.comensales} personas`,
      notas: reserva.notas,
    });
    setMostrarModal(true);
  };

  const guardarReserva = async (e) => {
    e.preventDefault();
    setError("");

    const fechaExtraida = form.fechaHora
      ? form.fechaHora.split("T")[0]
      : fechaFiltro;
    const horaExtraida = form.fechaHora
      ? form.fechaHora.split("T")[1]
      : "19:00";

    const payload = {
      fecha: fechaExtraida,
      hora: horaExtraida,
      cliente: form.cliente,
      celular: form.celular,
      comensales: form.personas.split(" ")[0],
      mesa: form.mesa,
      notas: form.notas,
    };

    try {
      if (reservaEditando) {
        await editarReservaAPI(reservaEditando, payload);
      } else {
        await crearReservaAPI(payload);
      }
      await recargarReservas();
      setMostrarModal(false);
    } catch (err) {
      setError(err.message);
    }
  };

  const reservasDelDia = useMemo(() => {
    return reservas.filter((r) => r.fecha === fechaFiltro);
  }, [reservas, fechaFiltro]);

  const estadisticas = useMemo(() => {
    const confirmadas = reservasDelDia.filter(
      (r) => r.estado === "Completado",
    ).length;
    const pendientes = reservasDelDia.filter(
      (r) => r.estado === "Pendiente",
    ).length;
    const mesasOcupadas = new Set(reservasDelDia.map((r) => r.mesa)).size;
    const mesasLibres = Math.max(0, mesas.length - mesasOcupadas);

    return { confirmadas, pendientes, mesasLibres };
  }, [reservasDelDia]);

  return (
    <div className="app-dashboard-admin">
      <NavbarAdmin
        pestanaActiva={pestanaActiva}
        setPestanaActiva={setPestanaActiva}
        onSalir={cerrarSesion}
      />

      <div className="container pb-5 px-3">
        {/* VISTA 1: RESUMEN DE HOY */}
        {pestanaActiva === "resumen" && (
          <>
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3 mb-4">
              <div>
                <h2 className="fw-bold mb-0 text-verde">
                  Buen día, {user?.nombre || "Valeria"}
                </h2>
                <p className="text-muted small mb-0">
                  Resumen del turno noche - {fechaFiltro}
                </p>
              </div>

              <div className="d-flex flex-wrap align-items-center gap-2 gap-md-3 w-100 w-md-auto">
                <input
                  type="date"
                  className="form-control admin-date-input"
                  value={fechaFiltro}
                  onChange={(e) => setFechaFiltro(e.target.value)}
                />
                <button
                  className="btn btn-dorado px-3 px-md-4 py-2 flex-grow-1 flex-md-grow-0 admin-btn-nueva"
                  onClick={abrirModalNueva}
                >
                  + Nueva Reserva Manual
                </button>
              </div>
            </div>

            <div className="row g-3 g-md-4 mb-4">
              <div className="col-12 col-md-4">
                <div className="card p-3 p-md-4 shadow-sm border-0 admin-stat-card">
                  <p className="text-muted mb-1 fw-semibold small">
                    RESERVAS CONFIRMADAS
                  </p>
                  <h2 className="fw-bold mb-0 text-verde">
                    {estadisticas.confirmadas}
                  </h2>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="card p-3 p-md-4 shadow-sm border-0 admin-stat-card">
                  <p className="text-muted mb-1 fw-semibold small">
                    MESAS LIBRES AHORA
                  </p>
                  <h2 className="fw-bold mb-0 text-verde">
                    {`0${estadisticas.mesasLibres}/0${mesas.length}`}
                  </h2>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="card p-3 p-md-4 shadow-sm border-0 admin-stat-card">
                  <p className="text-muted mb-1 fw-semibold small">
                    RESERVAS PENDIENTES
                  </p>
                  <h2 className="fw-bold mb-0 text-verde">
                    {estadisticas.pendientes}
                  </h2>
                </div>
              </div>
            </div>

            <h4 className="fw-bold mb-3 text-dark">
              Próximas llegadas (Próxima Hora)
            </h4>
            <div className="card border-0 shadow-sm admin-table-card">
              <div className="table-responsive">
                <table className="table table-borderless mb-0 align-middle">
                  <thead className="admin-table-head">
                    <tr>
                      <th className="py-3 ps-4 fw-normal">Hora</th>
                      <th className="py-3 fw-normal">Cliente</th>
                      <th className="py-3 fw-normal">Comensales</th>
                      <th className="py-3 fw-normal">Mesa asignada</th>
                      <th className="py-3 fw-normal text-center">Acción</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    {reservasDelDia.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="text-center py-4 text-muted">
                          No hay reservas para esta fecha.
                        </td>
                      </tr>
                    ) : (
                      reservasDelDia.map((fila, index) => (
                        <tr
                          key={fila.id}
                          className={
                            index !== reservasDelDia.length - 1
                              ? "admin-row-border"
                              : ""
                          }
                        >
                          <td className="py-3 ps-4 text-dark">{fila.hora}</td>
                          <td className="py-3 text-dark">{fila.cliente}</td>
                          <td className="py-3 text-dark">
                            {fila.comensales} personas
                          </td>
                          <td className="py-3 text-dark">{fila.mesa}</td>
                          <td className="py-3 text-center">
                            <div className="d-flex justify-content-center align-items-center gap-2">
                              <button
                                className={`btn rounded-pill px-3 py-1 btn-estado-reserva ${
                                  fila.estado === "Completado"
                                    ? "completado"
                                    : "pendiente"
                                }`}
                                onClick={() => alternarEstado(fila.id)}
                              >
                                {fila.estado}
                              </button>

                              <button
                                className="btn btn-sm btn-outline-secondary rounded-circle"
                                title="Editar reserva"
                                onClick={() => abrirModalEdicion(fila)}
                              >
                                ✏️
                              </button>

                              <button
                                className="btn btn-sm btn-outline-danger rounded-circle"
                                title="Eliminar reserva"
                                onClick={() =>
                                  eliminarReserva(fila.id, fila.cliente)
                                }
                              >
                                🗑️
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* VISTA 2: CALENDARIO INTERACTIVO */}
        {pestanaActiva === "calendario" && (
          <div className="card shadow-sm p-3 p-md-4 calendario-card">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3 mb-4">
              <div>
                <h3 className="fw-bold mb-0 text-verde">
                  Control de ocupación
                </h3>
                <p className="text-muted small mb-0">Vista en vivo del salón</p>
              </div>
              <div className="d-flex flex-wrap align-items-center gap-2 gap-md-3 w-100 w-md-auto">
                <input
                  type="date"
                  className="form-control admin-date-input"
                  value={fechaFiltro}
                  onChange={(e) => setFechaFiltro(e.target.value)}
                />
                <button
                  className="btn btn-dorado px-3 px-md-4 py-2 flex-grow-1 flex-md-grow-0 admin-btn-nueva"
                  onClick={abrirModalNueva}
                >
                  + Nueva Reserva Manual
                </button>
              </div>
            </div>

            <div className="table-responsive">
              <table className="table table-borderless align-middle text-center mb-0 calendario-tabla">
                <thead className="admin-table-head">
                  <tr>
                    <th className="calendario-col-mesa"></th>
                    {horas.map((h) => (
                      <th key={h} className="py-2 fw-normal">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {mesas.map((nombreMesa) => (
                    <tr key={nombreMesa}>
                      <td className="fw-bold text-start ps-3 calendario-mesa-celda">
                        {nombreMesa}
                      </td>
                      {horas.map((hora) => {
                        const reserva = reservas.find(
                          (r) =>
                            r.mesa === nombreMesa &&
                            r.hora === hora &&
                            r.fecha === fechaFiltro,
                        );

                        return (
                          <td key={hora} className="p-1 calendario-slot-celda">
                            {reserva && (
                              <div
                                className={`text-start p-2 text-white shadow-sm calendario-reserva-bloque ${
                                  reserva.estado === "Completado"
                                    ? "completado"
                                    : ""
                                }`}
                                onClick={() => abrirModalEdicion(reserva)}
                                title="Haz clic para editar esta reserva"
                              >
                                <strong>{reserva.cliente}</strong>
                                <br />
                                <small className="calendario-reserva-detalle">
                                  {reserva.comensales} per. ({reserva.estado})
                                </small>
                              </div>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <ModalReservaManual
        mostrar={mostrarModal}
        onCerrar={() => setMostrarModal(false)}
        onSubmit={guardarReserva}
        form={form}
        setForm={setForm}
        reservaEditando={reservaEditando}
        error={error}
        mesas={mesas}
        opcionesPersonas={opcionesPersonas}
      />
    </div>
  );
}

export default DashboardAdmin;

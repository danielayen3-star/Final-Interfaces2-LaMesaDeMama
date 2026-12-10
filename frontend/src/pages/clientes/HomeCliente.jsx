import { useState, useMemo, useCallback } from "react";
import { useLocation, useLoaderData } from "react-router-dom";
import MesaCard from "../../components/MesaCard";
import { crearReservaAPI } from "../../services/actions/reservasActions";
import { reservasLoader } from "../../services/loaders/reservasLoader";
import { mesasBase } from "../../data/mesas";

const opcionesPersonas = [
  "1 persona",
  "2 personas",
  "3 personas",
  "4 personas",
  "5 personas",
  "6 personas",
];

function HomeCliente() {
  const location = useLocation();

  // Estado local del paso (0: Inicio, 1: Fecha/Hora, 2: Mesa, 3: Datos, 4: Confirmado)
  const [paso, setPaso] = useState(location.state?.paso ?? 0);
  const [avisoAcceso, setAvisoAcceso] = useState(
    location.state?.accesoDenegado ?? "",
  );
  const [prevLocationKey, setPrevLocationKey] = useState(location.key);
  const [errorReserva, setErrorReserva] = useState("");
  const reservasIniciales = useLoaderData();
  const [reservas, setReservas] = useState(reservasIniciales || []);

  // Sincroniza el paso o mensajes de acceso al navegar desde el Navbar o ProtectedRoute
  if (location.key !== prevLocationKey) {
    setPrevLocationKey(location.key);
    if (location.state?.paso !== undefined) {
      setPaso(location.state.paso);
    }
    setAvisoAcceso(location.state?.accesoDenegado ?? "");
  }

  const [fechaSeleccionada, setFechaSeleccionada] = useState("2026-10-26");
  const [comensales, setComensales] = useState("2 personas");
  const [horaSeleccionada, setHoraSeleccionada] = useState("19:30");
  const [mesaSeleccionada, setMesaSeleccionada] = useState("Mesa 05");

  const [formDatos, setFormDatos] = useState({
    nombre: "",
    telefono: "",
    correo: "",
    notas: "",
    aceptaTerminos: false,
  });

  // useMemo: solo recalcula disponibilidad si cambian reservas, fecha u hora
  const mesas = useMemo(() => {
    return mesasBase.map((m) => {
      const estaOcupada = reservas.some(
        (r) =>
          r.mesa === m.id &&
          r.fecha === fechaSeleccionada &&
          r.hora === horaSeleccionada,
      );
      return {
        ...m,
        estado: estaOcupada ? "OCUPADA" : "DISPONIBLE",
      };
    });
  }, [reservas, fechaSeleccionada, horaSeleccionada]);

  // useCallback: mantiene la referencia estable para no romper React.memo en MesaCard
  const manejarSeleccionMesa = useCallback((idMesa) => {
    setMesaSeleccionada(idMesa);
  }, []);

  // Envía la reserva al Backend (POST /api/reservas)
  const enviarReserva = async (e) => {
    e.preventDefault();
    setErrorReserva("");

    if (!formDatos.aceptaTerminos) {
      alert(
        "Por favor acepta los términos de la reserva y la política de privacidad",
      );
      return;
    }

    try {
      await crearReservaAPI({
        fecha: fechaSeleccionada,
        hora: horaSeleccionada,
        cliente: formDatos.nombre,
        celular: formDatos.telefono,
        comensales: comensales.split(" ")[0],
        mesa: mesaSeleccionada,
        notas: formDatos.notas,
      });

      const actualizadas = await reservasLoader();
      setReservas(actualizadas);
      setPaso(4);
    } catch (err) {
      setErrorReserva(err.message);
    }
  };

  return (
    <div className="pb-5 px-2 px-md-0">
      {avisoAcceso && (
        <div className="container mb-3">
          <div
            className="alert alert-warning alert-dismissible fade show shadow-sm mb-0"
            role="alert"
          >
            {avisoAcceso}
            <button
              type="button"
              className="btn-close"
              aria-label="Cerrar aviso"
              onClick={() => setAvisoAcceso("")}
            ></button>
          </div>
        </div>
      )}

      {/* PANTALLA 0: INICIO (HOME) */}
      {paso === 0 && (
        <div className="container">
          <div className="p-4 p-md-5 text-white rounded-4 mb-4 shadow-sm bg-verde-oscuro">
            <p className="text-uppercase small mb-2 text-warning fw-semibold">
              Sabores que reunen
            </p>
            <h1 className="display-5 display-md-4 fw-bold mb-0">Una mesa.</h1>
            <h1 className="display-5 display-md-4 mb-4 font-serif-italic text-dorado-suave">
              Mil historias.
            </h1>
            <p className="lead mb-4 text-white-50 hero-lead">
              Cocina de autor inspirada en ingredientes locales, servida en un
              espacio donde cada detalle invita a quedarse.
            </p>
            <button
              className="btn btn-dark px-4 py-2 fw-semibold btn-hero-dark"
              onClick={() => setPaso(1)}
            >
              Hacer una reserva
            </button>
          </div>

          <div className="p-3 p-md-4 rounded-4 mb-4 bg-crema-suave">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-end mb-4">
              <div>
                <p className="text-muted small mb-1">Sin complicaciones</p>
                <h3 className="fw-bold mb-0 text-verde">
                  Tu mesa en{" "}
                  <span className="font-serif-italic text-dorado">
                    tres pasos
                  </span>
                </h3>
              </div>
              <p className="text-muted small mb-0 mt-2 mt-md-0 steps-desc">
                Reserva de forma rápida y segura. Nosotros nos encargamos del
                resto.
              </p>
            </div>

            <div className="row g-3 g-md-4">
              <div className="col-12 col-md-4">
                <div className="bg-white p-4 rounded-3 h-100 shadow-sm border border-light position-relative">
                  <span className="position-absolute top-0 end-0 p-3 text-muted fw-bold fst-italic">
                    01
                  </span>
                  <div className="fs-3 text-warning mb-2">⏱</div>
                  <h5 className="fw-bold text-dark">Elige tu momento</h5>
                  <p className="text-muted small mb-0">
                    Selecciona fecha, hora y personas.
                  </p>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="bg-white p-4 rounded-3 h-100 shadow-sm border border-light position-relative">
                  <span className="position-absolute top-0 end-0 p-3 text-muted fw-bold fst-italic">
                    02
                  </span>
                  <div className="fs-3 text-warning mb-2">☆</div>
                  <h5 className="fw-bold text-dark">Escoge tu mesa</h5>
                  <p className="text-muted small mb-0">
                    Elige tu espacio más cómodo.
                  </p>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="bg-white p-4 rounded-3 h-100 shadow-sm border border-light position-relative">
                  <span className="position-absolute top-0 end-0 p-3 text-muted fw-bold fst-italic">
                    03
                  </span>
                  <div className="fs-3 text-warning mb-2">✓</div>
                  <h5 className="fw-bold text-dark">Confirma y disfruta</h5>
                  <p className="text-muted small mb-0">
                    Recibe confirmación al instante.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 p-md-5 text-center text-white rounded-4 shadow-sm bg-verde-oscuro">
            <p className="small mb-1 text-uppercase text-warning fw-semibold">
              Te esperamos
            </p>
            <h2 className="fw-bold mb-1">Hay una mesa</h2>
            <h2 className="mb-3 font-serif-italic text-dorado">
              reservada para ti
            </h2>
            <p className="text-white-50 small mb-4">
              Convierte cualquier día en un momento especial
            </p>
            <button
              className="btn fw-semibold px-4 py-2 btn-crema-verde"
              onClick={() => setPaso(1)}
            >
              Reservar ahora
            </button>
          </div>
        </div>
      )}

      {/* WIZARD: PASOS 1, 2 Y 3 */}
      {paso >= 1 && paso <= 3 && (
        <div className="container">
          <div className="d-flex justify-content-center mb-4">
            <div className="d-flex flex-column flex-sm-row bg-white rounded-4 rounded-sm-pill p-1 shadow-sm border w-100 wizard-stepper">
              <div
                className={`flex-fill text-center py-2 px-3 rounded-pill fw-semibold small cursor-pointer ${
                  paso === 1
                    ? "bg-white text-danger border border-danger shadow-sm"
                    : "text-muted"
                }`}
                onClick={() => setPaso(1)}
              >
                ① Fecha y Hora
              </div>
              <div
                className={`flex-fill text-center py-2 px-3 rounded-pill fw-semibold small cursor-pointer ${
                  paso === 2
                    ? "bg-white text-danger border border-danger shadow-sm"
                    : "text-muted"
                }`}
                onClick={() => setPaso(2)}
              >
                ② Elegir mesa
              </div>
              <div
                className={`flex-fill text-center py-2 px-3 rounded-pill fw-semibold small cursor-pointer ${
                  paso === 3
                    ? "bg-white text-danger border border-danger shadow-sm"
                    : "text-muted"
                }`}
                onClick={() => setPaso(3)}
              >
                ③ Tus datos
              </div>
            </div>
          </div>

          <div className="row g-4 justify-content-center">
            {/* Columna Izquierda: Formulario */}
            <div className="col-12 col-lg-7">
              <div className="card p-3 p-md-4 p-lg-5 shadow-sm rounded-4 h-100 wizard-form-card">
                {/* PASO 1 */}
                {paso === 1 && (
                  <div>
                    <span className="text-uppercase small fw-bold text-muted d-block mb-1">
                      Paso 01
                    </span>
                    <h2 className="fw-bold mb-1 text-verde font-serif-tema">
                      ¿Cuándo nos visitas?
                    </h2>
                    <p className="text-muted small mb-4">
                      Elige el día, la hora y cuántos serán
                    </p>

                    <div className="mb-4">
                      <label className="small fw-semibold text-muted d-block mb-2">
                        Selecciona una fecha
                      </label>
                      <input
                        type="date"
                        className="form-control py-2 px-3 fw-bold shadow-sm cliente-date-input"
                        value={fechaSeleccionada}
                        onChange={(e) => setFechaSeleccionada(e.target.value)}
                      />
                    </div>

                    <label className="small fw-semibold text-muted d-block mb-2">
                      Número de personas
                    </label>
                    <div className="row g-2 mb-4">
                      {opcionesPersonas.map((cant) => {
                        const esSel = comensales === cant;
                        return (
                          <div className="col-6 col-sm-4" key={cant}>
                            <button
                              type="button"
                              className={`btn py-2 px-1 w-100 rounded-3 small fw-semibold text-truncate btn-opcion-cliente ${
                                esSel ? "seleccionado" : ""
                              }`}
                              onClick={() => setComensales(cant)}
                            >
                              👥 {cant}
                            </button>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mb-3">
                      <span className="badge rounded-pill text-dark px-3 py-1 mb-2 fw-normal badge-turno">
                        <em>12:00 Almuerzo</em>
                      </span>
                      <div className="row g-2">
                        {["12:00", "12:30", "13:00", "13:30"].map((h) => (
                          <div className="col-6 col-sm-3" key={h}>
                            <button
                              type="button"
                              className={`btn py-2 rounded-pill w-100 small btn-opcion-cliente ${
                                horaSeleccionada === h ? "seleccionado" : ""
                              }`}
                              onClick={() => setHoraSeleccionada(h)}
                            >
                              {h}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="badge rounded-pill text-dark px-3 py-1 mb-2 fw-normal badge-turno">
                        <em>19:00 Cena</em>
                      </span>
                      <div className="row g-2">
                        {["19:00", "19:30", "20:00", "20:30"].map((h) => (
                          <div className="col-6 col-sm-3" key={h}>
                            <button
                              type="button"
                              className={`btn py-2 rounded-pill w-100 small btn-opcion-cliente ${
                                horaSeleccionada === h ? "seleccionado" : ""
                              }`}
                              onClick={() => setHoraSeleccionada(h)}
                            >
                              {h}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* PASO 2 */}
                {paso === 2 && (
                  <div>
                    <span className="text-uppercase small fw-bold text-muted d-block mb-1">
                      Paso 02
                    </span>
                    <h2 className="fw-bold mb-1 text-verde font-serif-tema">
                      Elige tu mesa
                    </h2>
                    <p className="text-muted small mb-4">
                      Selecciona el espacio perfecto para tu visita
                    </p>

                    <div className="p-3 rounded-4 mesas-grid-box">
                      <p className="fst-italic text-muted small mb-3">Mesas:</p>
                      <div className="row g-2 g-md-3">
                        {mesas.map((m, index) => (
                          <div className="col-6 col-md-4" key={m.id}>
                            <MesaCard
                              mesa={m}
                              index={index}
                              seleccionada={mesaSeleccionada === m.id}
                              onSeleccionar={manejarSeleccionMesa}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* PASO 3 */}
                {paso === 3 && (
                  <div>
                    <span className="text-uppercase small fw-bold text-muted d-block mb-1">
                      Paso 03
                    </span>
                    <h2 className="fw-bold mb-1 text-verde font-serif-tema">
                      Completa tus datos
                    </h2>
                    <p className="text-muted small mb-4">
                      Usaremos esta información para confirmar tu reserva
                    </p>

                    {errorReserva && (
                      <div className="alert alert-danger py-2 small">
                        {errorReserva}
                      </div>
                    )}

                    <form onSubmit={enviarReserva} id="formCliente">
                      <div className="mb-3">
                        <label className="small fw-semibold text-muted d-block mb-1">
                          Nombres completos:
                        </label>
                        <input
                          type="text"
                          className="form-control rounded-3 py-2 cliente-form-input"
                          placeholder="Ej: Pablo Junior Yrureta Echaccaya"
                          required
                          value={formDatos.nombre}
                          onChange={(e) =>
                            setFormDatos({
                              ...formDatos,
                              nombre: e.target.value,
                            })
                          }
                        />
                      </div>

                      <div className="row g-3 mb-3">
                        <div className="col-12 col-md-6">
                          <label className="small fw-semibold text-muted d-block mb-1">
                            Teléfono:
                          </label>
                          <input
                            type="tel"
                            className="form-control rounded-3 py-2 cliente-form-input"
                            placeholder="999 999 999"
                            required
                            value={formDatos.telefono}
                            onChange={(e) =>
                              setFormDatos({
                                ...formDatos,
                                telefono: e.target.value,
                              })
                            }
                          />
                        </div>
                        <div className="col-12 col-md-6">
                          <label className="small fw-semibold text-muted d-block mb-1">
                            Correo electrónico:
                          </label>
                          <input
                            type="email"
                            className="form-control rounded-3 py-2 cliente-form-input"
                            placeholder="pablo@gmail.com"
                            required
                            value={formDatos.correo}
                            onChange={(e) =>
                              setFormDatos({
                                ...formDatos,
                                correo: e.target.value,
                              })
                            }
                          />
                        </div>
                      </div>

                      <div className="mb-3">
                        <label className="small fw-semibold text-muted d-block mb-1">
                          Solicitudes especiales (opcional):
                        </label>
                        <textarea
                          rows="3"
                          className="form-control rounded-3 cliente-form-input"
                          placeholder="Alergias, ocasión especial, etc..."
                          value={formDatos.notas}
                          onChange={(e) =>
                            setFormDatos({
                              ...formDatos,
                              notas: e.target.value,
                            })
                          }
                        />
                      </div>

                      <div className="form-check mt-3">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="checkTerminos"
                          checked={formDatos.aceptaTerminos}
                          onChange={(e) =>
                            setFormDatos({
                              ...formDatos,
                              aceptaTerminos: e.target.checked,
                            })
                          }
                        />
                        <label
                          className="form-check-label small text-muted"
                          htmlFor="checkTerminos"
                        >
                          Acepto los términos de la reserva y la política de
                          privacidad
                        </label>
                      </div>
                    </form>
                  </div>
                )}
              </div>
            </div>

            {/* Columna Derecha: Resumen Dinámico */}
            <div className="col-12 col-lg-4">
              <div className="p-4 rounded-4 text-white shadow-sm h-100 d-flex flex-column justify-content-between bg-verde-oscuro">
                <div>
                  {paso === 1 && (
                    <>
                      <div className="d-flex align-items-center gap-3 mb-4">
                        <div className="p-2 bg-white rounded-3 text-dark fs-4">
                          🗓
                        </div>
                        <h4 className="fw-bold mb-0 font-serif-tema">
                          Tu próxima experiencia
                        </h4>
                      </div>
                      <p className="text-white-50 small mb-4">
                        {fechaSeleccionada}
                      </p>
                      <div className="d-flex align-items-center gap-2 mb-2 text-white-50 small">
                        <span>🕒</span> <span>{horaSeleccionada}</span>
                      </div>
                      <div className="d-flex align-items-center gap-2 mb-4 text-white-50 small">
                        <span>👥</span> <span>{comensales}</span>
                      </div>
                      <hr className="resumen-divider" />
                      <div className="small text-white-50 mb-1 fw-bold">
                        Cancelación flexible
                      </div>
                      <small className="text-white-50 d-block mb-4">
                        Sin cargo hasta 2 horas antes
                      </small>
                    </>
                  )}

                  {paso === 2 && (
                    <>
                      <div className="text-center mb-4">
                        <span className="small text-warning text-uppercase fw-bold d-block mb-2">
                          Tu selección
                        </span>
                        <div className="rounded-circle d-inline-flex justify-content-center align-items-center bg-white p-3 mb-3 shadow">
                          <span className="fs-3">🍴</span>
                        </div>
                        <h3 className="fw-bold mb-0 font-serif-tema">
                          {mesaSeleccionada}
                        </h3>
                        <small className="text-white-50">
                          Capacidad para {comensales.split(" ")[0]}
                        </small>
                      </div>
                      <div className="small text-white-50 mb-2">
                        🗓 Fecha: {fechaSeleccionada}
                      </div>
                      <div className="small text-white-50 mb-2">
                        🕒 Hora: {horaSeleccionada}
                      </div>
                      <div className="small text-white-50 mb-4">
                        👥 Personas: {comensales}
                      </div>
                    </>
                  )}

                  {paso === 3 && (
                    <>
                      <div className="d-flex align-items-center gap-3 mb-4">
                        <div className="p-2 bg-white rounded-3 text-dark fs-4">
                          🏛
                        </div>
                        <div>
                          <h5 className="fw-bold mb-0 font-serif-tema">
                            Restaurante
                          </h5>
                          <small className="text-white-50">
                            Centro de Lima, Lima
                          </small>
                        </div>
                      </div>
                      <div className="small text-white-50 mb-2">
                        🗓 Fecha: {fechaSeleccionada}
                      </div>
                      <div className="small text-white-50 mb-2">
                        🕒 Hora: {horaSeleccionada}
                      </div>
                      <div className="small text-white-50 mb-2">
                        🍴 Mesa: {mesaSeleccionada}
                      </div>
                      <div className="small text-white-50 mb-4">
                        👥 Personas: {comensales}
                      </div>
                      <hr className="resumen-divider" />
                      <div className="d-flex justify-content-between align-items-center small text-white-50 mb-2">
                        <span>Total:</span>
                        <span className="fw-bold text-white">Sin costo</span>
                      </div>
                    </>
                  )}
                </div>

                <div className="pt-3">
                  {paso === 1 && (
                    <>
                      <button
                        className="btn btn-dorado w-100 py-2 mb-2 shadow-sm"
                        onClick={() => setPaso(2)}
                      >
                        Ver mesas disponibles
                      </button>
                      <button
                        className="btn w-100 py-1 text-white-50 small bg-transparent border-0"
                        onClick={() => setPaso(0)}
                      >
                        Volver al inicio
                      </button>
                    </>
                  )}

                  {paso === 2 && (
                    <>
                      <button
                        className="btn btn-dorado w-100 py-2 mb-2 shadow-sm"
                        onClick={() => setPaso(3)}
                      >
                        Continuar con mis datos
                      </button>
                      <button
                        className="btn w-100 py-1 text-white-50 small bg-transparent border-0"
                        onClick={() => setPaso(1)}
                      >
                        Cambiar fecha u hora
                      </button>
                    </>
                  )}

                  {paso === 3 && (
                    <>
                      <button
                        type="submit"
                        form="formCliente"
                        className="btn btn-dorado w-100 py-2 mb-1 shadow-sm"
                      >
                        Confirmar reserva
                      </button>
                      <small className="text-white-50 text-center d-block resumen-nota-pequena">
                        Confirmación inmediata y segura
                      </small>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PANTALLA 4: CONFIRMACIÓN */}
      {paso === 4 && (
        <div className="container d-flex justify-content-center py-4">
          <div className="p-4 p-md-5 rounded-4 text-white text-center shadow-lg w-100 confirmacion-card">
            <div className="rounded-circle d-inline-flex justify-content-center align-items-center mb-3 confirmacion-icono">
              ✓
            </div>
            <p className="small text-uppercase text-warning fw-bold mb-1">
              Reserva confirmada
            </p>
            <h2 className="fw-bold mb-2 font-serif-tema">
              ¡Tu mesa está lista!
            </h2>
            <p className="text-white-50 small mb-4">
              Enviamos todos los detalles a tu correo electrónico
            </p>

            <div className="bg-white rounded-4 p-3 mb-4 shadow-sm">
              <small className="text-muted fw-bold d-block text-uppercase confirmacion-etiqueta">
                Código de reserva
              </small>
              <h2 className="fw-bold mb-0 confirmacion-codigo">#RES-9090</h2>
            </div>

            <div className="bg-white text-dark rounded-4 p-3 mb-4 row g-2 text-center shadow-sm mx-0">
              <div className="col-6 col-sm-3">
                <span className="d-block text-warning fs-5">🗓</span>
                <small className="text-muted d-block confirmacion-dato-label">
                  Fecha:
                </small>
                <strong className="confirmacion-dato-valor">
                  {fechaSeleccionada}
                </strong>
              </div>
              <div className="col-6 col-sm-3">
                <span className="d-block text-warning fs-5">🕒</span>
                <small className="text-muted d-block confirmacion-dato-label">
                  Hora:
                </small>
                <strong className="confirmacion-dato-valor">
                  {horaSeleccionada}
                </strong>
              </div>
              <div className="col-6 col-sm-3">
                <span className="d-block text-warning fs-5">🍴</span>
                <small className="text-muted d-block confirmacion-dato-label">
                  Mesa:
                </small>
                <strong className="confirmacion-dato-valor">
                  {mesaSeleccionada}
                </strong>
              </div>
              <div className="col-6 col-sm-3">
                <span className="d-block text-warning fs-5">👥</span>
                <small className="text-muted d-block confirmacion-dato-label">
                  Personas:
                </small>
                <strong className="confirmacion-dato-valor">
                  {comensales.split(" ")[0]}
                </strong>
              </div>
            </div>

            <button
              className="btn btn-dorado w-100 py-2 mb-2 shadow-sm rounded-pill"
              onClick={() =>
                alert("Descargando comprobante de reserva #RES-9090...")
              }
            >
              📥 Descargar Reserva
            </button>
            <button
              className="btn btn-dorado w-100 py-2 shadow-sm rounded-pill"
              onClick={() => setPaso(0)}
            >
              ⌂ Volver al inicio
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default HomeCliente;

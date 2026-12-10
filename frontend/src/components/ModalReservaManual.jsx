function ModalReservaManual({
  mostrar,
  onCerrar,
  onSubmit,
  form,
  setForm,
  reservaEditando,
  error,
  mesas,
  opcionesPersonas,
}) {
  if (!mostrar) return null;

  return (
    <div className="modal-backdrop-custom position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center">
      <div className="card border-0 p-4 shadow-lg modal-card-custom">
        <div className="text-center mb-4">
          <h3 className="d-inline-block px-3 py-1 m-0 fw-bold text-dorado">
            {reservaEditando
              ? "Editar reserva manual"
              : "Registrar reserva manual"}
          </h3>
        </div>

        <form onSubmit={onSubmit}>
          <div className="row g-4 mb-4">
            <div className="col-6">
              <label className="form-label small fw-normal text-white">
                NOMBRE DEL CLIENTE
              </label>
              <input
                type="text"
                className="form-control border-0 modal-input-crema"
                placeholder="Ej. Juan Perez"
                required
                value={form.cliente}
                onChange={(e) => setForm({ ...form, cliente: e.target.value })}
              />
            </div>
            <div className="col-6">
              <label className="form-label small fw-normal text-white">
                CELULAR
              </label>
              <input
                type="tel"
                className="form-control border-0 modal-input-crema"
                placeholder="Ej. 958632147"
                required
                value={form.celular}
                onChange={(e) => setForm({ ...form, celular: e.target.value })}
              />
            </div>

            <div className="col-6">
              <label className="form-label small fw-normal text-white">
                FECHA Y HORA
              </label>
              <input
                type="datetime-local"
                className="form-control border-0 modal-input-crema"
                required
                value={form.fechaHora}
                onChange={(e) =>
                  setForm({ ...form, fechaHora: e.target.value })
                }
              />
            </div>

            <div className="col-6">
              <label className="form-label small fw-normal text-white">
                ASIGNAR MESA
              </label>
              <select
                className="form-select border-0 modal-input-crema"
                required
                value={form.mesa}
                onChange={(e) => setForm({ ...form, mesa: e.target.value })}
              >
                {mesas.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-6">
              <label className="form-label small fw-normal text-white">
                PERSONAS
              </label>
              <select
                className="form-select border-0 modal-input-crema"
                required
                value={form.personas}
                onChange={(e) => setForm({ ...form, personas: e.target.value })}
              >
                {opcionesPersonas.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-6">
              <label className="form-label small fw-normal text-white">
                NOTAS
              </label>
              <input
                type="text"
                className="form-control border-0 modal-input-crema"
                placeholder="Llamada telefónica, etc..."
                value={form.notas}
                onChange={(e) => setForm({ ...form, notas: e.target.value })}
              />
            </div>
          </div>

          <div className="d-flex justify-content-end gap-3 mt-2">
            <button
              type="button"
              className="btn px-4 btn-outline-dorado"
              onClick={onCerrar}
            >
              Cancelar
            </button>
            {error && (
              <span className="text-danger fw-bold align-self-center me-auto">
                {error}
              </span>
            )}
            <button type="submit" className="btn px-4 btn-dorado">
              {reservaEditando ? "Actualizar Reserva" : "Guardar Reserva"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ModalReservaManual;

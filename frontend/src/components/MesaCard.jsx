import { memo } from "react";

function MesaCard({ mesa, index, seleccionada, onSeleccionar }) {
  const ocupada = mesa.estado === "OCUPADA";
  const estadoClase = seleccionada
    ? "seleccionada"
    : ocupada
      ? "ocupada"
      : "disponible";

  return (
    <div
      className={`mesa-card p-3 text-center rounded-3 h-100 shadow-sm ${
        seleccionada ? "seleccionada" : ""
      } ${ocupada ? "ocupada" : ""}`}
      onClick={() => {
        if (!ocupada) onSeleccionar(mesa.id);
      }}
    >
      <div
        className={`mesa-badge rounded-pill d-inline-block px-3 py-1 text-white mb-2 fw-bold ${
          ocupada ? "ocupada" : ""
        }`}
      >
        {index + 1}
      </div>
      <h6 className="fw-bold mb-0 text-dark">{mesa.id}</h6>
      <small className="text-muted d-block mesa-cap">{mesa.cap}</small>
      <span className={`fw-bold d-block mt-2 mesa-estado ${estadoClase}`}>
        {seleccionada ? "SELECCIONADA" : mesa.estado}
      </span>
    </div>
  );
}

export default memo(MesaCard);

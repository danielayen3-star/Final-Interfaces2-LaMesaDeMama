const API_URL = "https://lamesademama-backend.onrender.com/api/reservas";

// Crear nueva reserva (POST)
export async function crearReservaAPI(nuevaReserva) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(nuevaReserva),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Error al crear la reserva");
  }

  return data;
}

// Editar reserva existente (PUT)
export async function editarReservaAPI(id, datosActualizados) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datosActualizados),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Error al actualizar la reserva");
  }

  return data;
}

// Cambiar estado Pendiente <-> Completado (PATCH)
export async function cambiarEstadoAPI(id) {
  const response = await fetch(`${API_URL}/${id}/estado`, {
    method: "PATCH",
  });

  if (!response.ok) {
    throw new Error("Error al cambiar el estado");
  }

  return response.json();
}

// Eliminar reserva (DELETE)
export async function eliminarReservaAPI(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Error al eliminar la reserva");
  }

  return response.json();
}

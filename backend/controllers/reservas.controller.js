import { leerReservas, guardarReservas } from "../utils/reservas.utils.js";

// 1. Listar todas las reservas (GET)
export async function getReservas(req, res) {
  try {
    const reservas = await leerReservas();
    res.json(reservas);
  } catch (error) {
    res.status(500).json({ error: "Error al leer las reservas" });
  }
}

// 2. Crear nueva reserva validando conflictos (POST)
export async function createReserva(req, res) {
  try {
    const reservas = await leerReservas();
    const { fecha, hora, cliente, comensales, mesa, celular, notas } = req.body;

    // Prevención de conflictos en el servidor
    const conflicto = reservas.find(
      (r) => r.mesa === mesa && r.fecha === fecha && r.hora === hora,
    );

    if (conflicto) {
      return res.status(409).json({
        error: "¡Error! Esta mesa ya está reservada en ese horario.",
      });
    }

    const nuevaReserva = {
      id: Date.now(),
      fecha,
      hora,
      cliente,
      comensales: String(comensales),
      mesa,
      celular: celular || "",
      notas: notas || "",
      estado: "Pendiente",
    };

    const actualizadas = [...reservas, nuevaReserva].sort((a, b) =>
      a.hora.localeCompare(b.hora),
    );

    await guardarReservas(actualizadas);
    res.status(201).json(nuevaReserva);
  } catch (error) {
    res.status(500).json({ error: "Error al crear la reserva" });
  }
}

// 3. Editar una reserva existente (PUT)
export async function updateReserva(req, res) {
  try {
    const reservas = await leerReservas();
    const id = Number(req.params.id);
    const { fecha, hora, cliente, comensales, mesa, celular, notas } = req.body;

    const conflicto = reservas.find(
      (r) =>
        r.mesa === mesa && r.fecha === fecha && r.hora === hora && r.id !== id,
    );

    if (conflicto) {
      return res.status(409).json({
        error: "¡Error! Esta mesa ya está reservada en ese horario.",
      });
    }

    const actualizadas = reservas
      .map((r) =>
        r.id === id
          ? {
              ...r,
              fecha,
              hora,
              cliente,
              comensales: String(comensales),
              mesa,
              celular,
              notas,
            }
          : r,
      )
      .sort((a, b) => a.hora.localeCompare(b.hora));

    await guardarReservas(actualizadas);
    res.json({ mensaje: "Reserva actualizada" });
  } catch (error) {
    res.status(500).json({ error: "Error al actualizar la reserva" });
  }
}

// 4. Alternar estado Pendiente <-> Completado (PATCH)
export async function toggleEstadoReserva(req, res) {
  try {
    const reservas = await leerReservas();
    const id = Number(req.params.id);

    const actualizadas = reservas.map((r) =>
      r.id === id
        ? {
            ...r,
            estado: r.estado === "Completado" ? "Pendiente" : "Completado",
          }
        : r,
    );

    await guardarReservas(actualizadas);
    res.json({ mensaje: "Estado actualizado" });
  } catch (error) {
    res.status(500).json({ error: "Error al cambiar el estado" });
  }
}

// 5. Eliminar una reserva (DELETE)
export async function deleteReserva(req, res) {
  try {
    const reservas = await leerReservas();
    const id = Number(req.params.id);

    const actualizadas = reservas.filter((r) => r.id !== id);
    await guardarReservas(actualizadas);

    res.json({ mensaje: "Reserva eliminada correctamente" });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar la reserva" });
  }
}

export async function reservasLoader() {
  const response = await fetch(
    "https://lamesademama-backend.onrender.com/api/reservas",
  );

  if (!response.ok) {
    throw new Error("No se pudieron cargar las reservas desde el servidor");
  }

  return response.json();
}

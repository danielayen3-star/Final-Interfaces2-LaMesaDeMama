export async function reservasLoader() {
  const response = await fetch("http://localhost:3000/api/reservas");

  if (!response.ok) {
    throw new Error("No se pudieron cargar las reservas desde el servidor");
  }

  return response.json();
}

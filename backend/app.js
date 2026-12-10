import express from "express";
import { corsMiddleware } from "./middleware/cors.js";
import reservasRoutes from "./routes/reservas.routes.js";

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares globales
app.use(corsMiddleware);
app.use(express.json());

// Rutas de la API
app.use("/api/reservas", reservasRoutes);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

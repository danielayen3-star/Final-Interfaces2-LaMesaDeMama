import { Router } from "express";
import {
  getReservas,
  createReserva,
  updateReserva,
  toggleEstadoReserva,
  deleteReserva,
} from "../controllers/reservas.controller.js";

const router = Router();

router.get("/", getReservas);
router.post("/", createReserva);
router.put("/:id", updateReserva);
router.patch("/:id/estado", toggleEstadoReserva);
router.delete("/:id", deleteReserva);

export default router;

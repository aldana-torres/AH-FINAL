import { Router } from "express"
import * as eventController from "../controllers/events.controller.js"

const router = Router()

// Página principal
router.get("/", eventController.inicio)

// Listado de eventos
router.get("/events", eventController.getEvents)

// Detalle de evento
router.get("/events/:id", eventController.getEventById)

// Formularios
router.get("/events/nuevo", eventController.nuevoEventoForm)
router.get("/events/editar/:id", eventController.editarEventoForm)
router.get("/events/eliminar/:id", eventController.eliminarEventoForm)

// Acciones
router.post("/events", eventController.guardarEvento)
router.post("/events/editar/:id", eventController.editarEvento)
router.post("/events/eliminar/:id", eventController.eliminarEvento)

export default router

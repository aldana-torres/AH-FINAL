import { Router } from "express"
import * as eventController from "../controller/events.controller.js"
import {
    verifyToken,
    verifyAdmin
} from "../../middlewares/auth.middleware.js"

const router = Router()

// Eventos públicos
router.get("/api/events", eventController.getEvents)
router.get("/api/events/:id", eventController.getEventById)

// Eventos: solamente administradores
router.post(
    "/api/events",
    verifyToken,
    verifyAdmin,
    eventController.saveEvent
)

router.delete(
    "/api/events/:id",
    verifyToken,
    verifyAdmin,
    eventController.deleteEvent
)

router.put(
    "/api/events/:id",
    verifyToken,
    verifyAdmin,
    eventController.replaceEvent
)

export default router

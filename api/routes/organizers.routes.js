import { Router } from "express"
import * as organizerController from "../controller/organizers.controller.js"
import {
    verifyToken,
    verifyAdmin
} from "../../middlewares/auth.middleware.js"

const router = Router()

// Rutas públicas
router.get("/api/organizers", organizerController.getOrganizers)

router.get(
    "/api/organizers/:id",
    organizerController.getOrganizerById
)

router.get(
    "/api/organizers/:id/events",
    organizerController.getEventsByOrganizer
)

// Rutas exclusivas para administradores
router.post(
    "/api/organizers",
    verifyToken,
    verifyAdmin,
    organizerController.saveOrganizer
)

router.put(
    "/api/organizers/:id",
    verifyToken,
    verifyAdmin,
    organizerController.replaceOrganizer
)

router.delete(
    "/api/organizers/:id",
    verifyToken,
    verifyAdmin,
    organizerController.deleteOrganizer
)

export default router

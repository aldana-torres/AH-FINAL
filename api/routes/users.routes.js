import { Router } from "express"
import * as userController from "../../controllers/users.controller.js"

import {
    verifyToken,
    verifyAdmin
} from "../../middlewares/auth.middleware.js"

const router = Router()

// Rutas públicas
router.post("/api/users/register", userController.register)
router.post("/api/users/login", userController.login)

// Perfil del usuario autenticado
router.get(
    "/api/users/profile",
    verifyToken,
    userController.getProfile
)

// Rutas exclusivas para administradores
router.get(
    "/api/users",
    verifyToken,
    verifyAdmin,
    userController.getUsers
)

router.get(
    "/api/users/:id",
    verifyToken,
    verifyAdmin,
    userController.getUser
)

router.put(
    "/api/users/:id",
    verifyToken,
    verifyAdmin,
    userController.updateUser
)

router.delete(
    "/api/users/:id",
    verifyToken,
    verifyAdmin,
    userController.deleteUser
)

export default router

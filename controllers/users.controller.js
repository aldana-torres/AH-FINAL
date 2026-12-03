import * as userService from "../services/users.service.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import { ObjectId } from "mongodb"

// Registrar usuario
export async function register(req, res) {
    try {
        const { nombre, email, password } = req.body

        if (!nombre || !email || !password) {
            return res.status(400).json({
                message: "Todos los campos son obligatorios"
            })
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

        if (!emailRegex.test(email.trim())) {
            return res.status(400).json({
                message: "El email no es válido"
            })
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "La contraseña debe tener al menos 8 caracteres"
            })
        }

        const user = await userService.createUser({
            nombre,
            email,
            password
        })

        return res.status(201).json({
            message: "Usuario registrado correctamente",
            user
        })
    } catch (error) {
        if (error.message === "El email ya está registrado") {
            return res.status(409).json({
                message: error.message
            })
        }

        console.error(error)
        return res.status(500).json({
            message: "Error al registrar el usuario"
        })
    }
}

// Iniciar sesión
export async function login(req, res) {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                message: "Email y contraseña son obligatorios"
            })
        }

        const user = await userService.getUserByEmail(email)

        if (!user) {
            return res.status(401).json({
                message: "Email o contraseña incorrectos"
            })
        }

        const passwordCorrect = await bcrypt.compare(
            password,
            user.password
        )

        if (!passwordCorrect) {
            return res.status(401).json({
                message: "Email o contraseña incorrectos"
            })
        }

        if (!process.env.JWT_SECRET) {
            throw new Error("No está configurada la clave JWT")
        }

        const token = jwt.sign(
            {
                id: user._id.toString(),
                email: user.email,
                rol: user.rol || "usuario"
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "2h"
            }
        )

        return res.status(200).json({
            message: "Inicio de sesión correcto",
            token,
            user: {
                id: user._id,
                nombre: user.nombre,
                email: user.email,
                rol: user.rol || "usuario"
            }
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message: "Error al iniciar sesión"
        })
    }
}

// Obtener perfil
export function getProfile(req, res) {
    return res.status(200).json({
        message: "Acceso autorizado",
        user: req.user
    })
}

// Listar todos los usuarios
export async function getUsers(req, res) {
    try {
        const users = await userService.getAllUsers()
        return res.status(200).json(users)
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message: "Error al obtener los usuarios"
        })
    }
}

// Consultar usuario por ID
export async function getUser(req, res) {
    try {
        const { id } = req.params

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "ID de usuario inválido"
            })
        }

        const user = await userService.getUserById(id)

        if (!user) {
            return res.status(404).json({
                message: "Usuario no encontrado"
            })
        }

        return res.status(200).json(user)
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message: "Error al obtener el usuario"
        })
    }
}

// Editar usuario
export async function updateUser(req, res) {
    try {
        const { id } = req.params
        const { nombre, email, rol } = req.body

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "ID de usuario inválido"
            })
        }

        if (!nombre?.trim() || !email?.trim() || !rol) {
            return res.status(400).json({
                message: "Todos los campos son obligatorios"
            })
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

        if (!emailRegex.test(email.trim())) {
            return res.status(400).json({
                message: "El email no es válido"
            })
        }

        if (!["admin", "usuario"].includes(rol)) {
            return res.status(400).json({
                message: "El rol debe ser admin o usuario"
            })
        }

        const usuarioActual = await userService.getUserById(id)

        if (!usuarioActual) {
            return res.status(404).json({
                message: "Usuario no encontrado"
            })
        }

        // Evitar que el administrador conectado se quite su propio rol.
        if (id === req.user.id && rol !== "admin") {
            return res.status(400).json({
                message: "No podés quitarte tu propio rol de administrador"
            })
        }

        // Evitar dejar el sistema sin administradores.
        if (usuarioActual.rol === "admin" && rol !== "admin") {
            const cantidadAdmins = await userService.contarAdministradores()

            if (cantidadAdmins <= 1) {
                return res.status(400).json({
                    message: "No se puede quitar el rol al último administrador"
                })
            }
        }

        const resultado = await userService.updateUser(id, {
            nombre,
            email,
            rol
        })

        if (resultado.matchedCount === 0) {
            return res.status(404).json({
                message: "Usuario no encontrado"
            })
        }

        return res.status(200).json({
            message: "Usuario actualizado correctamente"
        })
    } catch (error) {
        if (error.message === "El email ya está registrado") {
            return res.status(409).json({
                message: error.message
            })
        }

        console.error(error)
        return res.status(500).json({
            message: "Error al actualizar el usuario"
        })
    }
}

// Eliminar usuario
export async function deleteUser(req, res) {
    try {
        const { id } = req.params

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "ID de usuario inválido"
            })
        }

        if (id === req.user.id) {
            return res.status(400).json({
                message: "No podés eliminar tu propio usuario"
            })
        }

        const usuarioActual = await userService.getUserById(id)

        if (!usuarioActual) {
            return res.status(404).json({
                message: "Usuario no encontrado"
            })
        }

        // No permitir eliminar cuentas de administradores.
        if (usuarioActual.rol === "admin") {
            return res.status(400).json({
                message: "No se pueden eliminar cuentas de administradores"
            })
        }

        const resultado = await userService.deleteUser(id)

        if (resultado.deletedCount === 0) {
            return res.status(404).json({
                message: "Usuario no encontrado"
            })
        }

        return res.status(200).json({
            message: "Usuario eliminado correctamente"
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message: "Error al eliminar el usuario"
        })
    }
}

import { ObjectId } from "mongodb"
import { getDB } from "../src/db.js"
import bcrypt from "bcryptjs"

// Registrar usuario
export async function createUser(userData) {
    const db = getDB()
    const users = db.collection("Users")

    const existingUser = await users.findOne({
        email: userData.email.toLowerCase().trim()
    })

    if (existingUser) {
        throw new Error("El email ya está registrado")
    }

    const hashedPassword = await bcrypt.hash(userData.password, 10)

    const newUser = {
        nombre: userData.nombre.trim(),
        email: userData.email.toLowerCase().trim(),
        password: hashedPassword,
        rol: "usuario",
        createdAt: new Date()
    }

    const result = await users.insertOne(newUser)

    return {
        id: result.insertedId,
        nombre: newUser.nombre,
        email: newUser.email,
        rol: newUser.rol
    }
}

// Buscar usuario por email (login)
export async function getUserByEmail(email) {
    const db = getDB()

    return await db.collection("Users").findOne({
        email: email.toLowerCase().trim()
    })
}

// Obtener todos los usuarios sin mostrar contraseñas
export async function getAllUsers() {
    const db = getDB()

    return await db.collection("Users")
        .find({}, {
            projection: { password: 0 }
        })
        .toArray()
}

// Obtener un usuario por ID
export async function getUserById(id) {
    const db = getDB()

    return await db.collection("Users").findOne(
        { _id: new ObjectId(id) },
        { projection: { password: 0 } }
    )
}

// Actualizar nombre, email y rol
export async function updateUser(id, userData) {
    const db = getDB()
    const users = db.collection("Users")

    const email = userData.email.toLowerCase().trim()

    const existingUser = await users.findOne({
        email,
        _id: { $ne: new ObjectId(id) }
    })

    if (existingUser) {
        throw new Error("El email ya está registrado")
    }

    return await users.updateOne(
        { _id: new ObjectId(id) },
        {
            $set: {
                nombre: userData.nombre.trim(),
                email,
                rol: userData.rol
            }
        }
    )
}

// Eliminar usuario
export async function deleteUser(id) {
    const db = getDB()

    return await db.collection("Users").deleteOne({
        _id: new ObjectId(id)
    })
}

// Contar administradores registrados
export async function contarAdministradores() {
    const db = getDB()

    return await db.collection("Users").countDocuments({
        rol: "admin"
    })
}

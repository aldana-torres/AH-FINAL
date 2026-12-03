import * as organizerService from "../../services/organizers.service.js"
import { validateOrganizer } from "../schemas/organizer.schema.js"
import { ObjectId } from "mongodb"

export async function getOrganizers(req, res) {
    try {
        console.log("Entró a getOrganizers")

        const organizers = await organizerService.getAllOrganizers()

        console.log("Organizadores encontrados:", organizers.length)

        return res.status(200).json(organizers)

    } catch (error) {
        console.error("ERROR REAL:", error)

        return res.status(500).json({
            message: "Error al traer los organizadores",
            detalle: error.message
        })
    }
}

export async function saveOrganizer(req, res) {
    try {
        const error = validateOrganizer(req.body)

        if (error) {
            return res.status(400).json({ message: error })
        }

        const { nombre } = req.body

        await organizerService.createOrganizer({
            nombre: nombre.trim()
        })

        return res.status(201).json({
            message: "Organizador creado correctamente"
        })
    } catch (error) {
        console.error("Error al crear organizador:", error)
        return res.status(500).json({
            message: "Error al crear el organizador"
        })
    }
}

export async function getEventsByOrganizer(req, res) {
    try {
        const organizerId = req.params.id

        if (!ObjectId.isValid(organizerId)) {
            return res.status(400).json({
                message: "ID de organizador inválido"
            })
        }

        const events = await organizerService.getEventsByOrganizer(organizerId)

        return res.status(200).json(events)
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message: "Error al traer los eventos del organizador"
        })
    }
}


export async function deleteOrganizer(req, res) {
    try {
        const { id } = req.params

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "ID de organizador inválido"
            })
        }

        // Comprobar si el organizador tiene eventos asociados
        const eventos = await organizerService.getEventsByOrganizer(id)

        if (eventos.length > 0) {
            return res.status(400).json({
                message: "No se puede eliminar un organizador que tiene eventos asociados"
            })
        }

        const result = await organizerService.deleteOrganizer(id)

        if (result.deletedCount === 0) {
            return res.status(404).json({
                message: "Organizador no encontrado"
            })
        }

        return res.status(200).json({
            message: "Organizador eliminado correctamente"
        })

    } catch (error) {
        console.error(error)

        return res.status(500).json({
            message: "Error al eliminar el organizador"
        })
    }
}

export async function replaceOrganizer(req, res) {
    try {
        const { id } = req.params

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "ID inválido"
            })
        }

        const error = validateOrganizer(req.body)

        if (error) {
            return res.status(400).json({ message: error })
        }

        const { nombre } = req.body

        const resultado = await organizerService.updateOrganizer(id, {
            nombre: nombre.trim()
        })

        if (resultado.matchedCount === 0) {
            return res.status(404).json({
                message: "Organizador no encontrado"
            })
        }

        return res.status(200).json({
            message: "Organizador actualizado correctamente"
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message: "Error al actualizar el organizador"
        })
    }
}


export async function getOrganizerById(req, res) {
    try {
        const { id } = req.params

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "ID de organizador inválido"
            })
        }

        const organizer = await organizerService.getOrganizerById(id)

        if (!organizer) {
            return res.status(404).json({
                message: "Organizador no encontrado"
            })
        }

        return res.status(200).json(organizer)

    } catch (error) {
        console.error(error)

        return res.status(500).json({
            message: "Error al obtener el organizador"
        })
    }
}

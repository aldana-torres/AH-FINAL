import * as eventService from "../../services/events.service.js"
import { validateEvent } from "../schemas/event.schema.js"
import { ObjectId } from "mongodb"


export async function getEvents(req, res) {
    try {
        const events = await eventService.getAllEvents(req.query)
        res.status(200).json(events)
    } catch (error) {
        res.status(500).json({
            message: "Error al traer los eventos"
        })
    }
}


export async function getEventById(req, res) {
    try {
        const { id } = req.params

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "ID de evento inválido"
            })
        }

        const event = await eventService.getEventById(id)

        if (!event) {
            return res.status(404).json({
                message: "Evento no encontrado"
            })
        }

        return res.status(200).json(event)

    } catch (error) {
        console.error(error)

        return res.status(500).json({
            message: "Error al obtener el evento"
        })
    }
}


export async function saveEvent(req, res) {
    try {
        const error = validateEvent(req.body)

        if (error) {
            return res.status(400).json({
                message: error
            })
        }

        const {
            nombre,
            artista,
            descripcion,
            genero,
            zona,
            fecha,
            lugar,
            imagen,
            link,
            organizadorId
        } = req.body

        await eventService.createEvent({
            nombre: nombre.trim(),
            artista: artista.trim(),
            descripcion: descripcion.trim(),
            genero: genero.trim(),
            zona: zona.trim(),
            fecha: fecha.trim(),
            lugar: lugar.trim(),
            imagen: imagen?.trim() || "",
            link: link?.trim() || "",
            organizadorId: organizadorId.trim()
        })

        return res.status(201).json({
            message: "Evento creado correctamente"
        })

    } catch (error) {
        console.error("Error al crear evento:", error)

        return res.status(500).json({
            message: "Error al crear el evento"
        })
    }
}

export async function deleteEvent(req, res) {
    try {
        const { id } = req.params

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "ID de evento inválido"
            })
        }

        const result = await eventService.deleteEvent(id)

        if (result.deletedCount === 0) {
            return res.status(404).json({
                message: "Evento no encontrado"
            })
        }

        return res.status(200).json({
            message: "Evento eliminado correctamente"
        })

    } catch (error) {
        console.error(error)

        return res.status(500).json({
            message: "Error al eliminar el evento"
        })
    }
}

export async function replaceEvent(req, res) {
    try {
        const { id } = req.params

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "ID de evento inválido"
            })
        }

        const error = validateEvent(req.body)

        if (error) {
            return res.status(400).json({
                message: error
            })
        }

        const {
            nombre,
            artista,
            descripcion,
            genero,
            zona,
            fecha,
            lugar,
            imagen,
            link,
            organizadorId
        } = req.body

        const result = await eventService.updateEvent(id, {
            nombre: nombre.trim(),
            artista: artista.trim(),
            descripcion: descripcion.trim(),
            genero: genero.trim(),
            zona: zona.trim(),
            fecha: fecha.trim(),
            lugar: lugar.trim(),
            imagen: imagen?.trim() || "",
            link: link?.trim() || "",
            organizadorId: organizadorId.trim()
        })

        if (result.matchedCount > 0) {
            return res.status(200).json({
                message: "Evento actualizado correctamente"
            })
        }

        return res.status(404).json({
            message: "Evento no encontrado"
        })

    } catch (error) {
        console.error(error)

        return res.status(500).json({
            message: "Error al actualizar el evento"
        })
    }
}

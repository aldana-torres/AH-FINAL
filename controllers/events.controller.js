
import { ObjectId } from "mongodb"
import * as eventService from "../services/events.service.js"
import * as eventView from "../views/events.js"
import * as eventFormView from "../views/event-form.js"
import * as eventDetailView from "../views/event-detail.js"
import * as indexView from "../views/index.js"
import * as organizerService from "../services/organizers.service.js"

export function inicio(req, res) {
    res.send(indexView.inicio())
}

export async function getEvents(req, res) {
    try {
        const events = await eventService.getAllEvents(req.query)
        res.send(eventView.listadoEventos(events))
    } catch (error) {
        console.error(error)
        res.status(500).send("Error al obtener los eventos")
    }
}

export async function nuevoEventoForm(req, res) {
    try {
        const organizers = await organizerService.getAllOrganizers()

        res.send(eventFormView.nuevoEventoForm(organizers))

    } catch (error) {
        console.error("Error al cargar el formulario:", error)

        res.status(500).send("Error al cargar el formulario")
    }
}

export async function editarEventoForm(req, res) {
    try {
        const id = req.params.id

        if (!ObjectId.isValid(id)) {
            return res.status(400).send("ID inválido")
        }

        const evento = await eventService.getEventById(id)

        const organizers = await organizerService.getAllOrganizers()

        if (!evento) {
            return res.status(404).send("Evento no encontrado")
        }

        res.send(eventFormView.editarEventoForm(evento, organizers))

    } catch (error) {
        console.error("Error al cargar el formulario de edición:", error)

        res.status(500).send("Error al cargar el evento")
    }
}

export async function editarEvento(req, res) {
    try {
        const id = req.params.id

        if (!ObjectId.isValid(id)) {
            return res.status(400).send("ID inválido")
        }

        const eventoExistente = await eventService.getEventById(id)

        if (!eventoExistente) {
            return res.status(404).send("Evento no encontrado")
        }

        if (req.body.organizadorId) {
            if (!ObjectId.isValid(req.body.organizadorId)) {
                return res.status(400).send("ID de organizador inválido")
            }

            const organizer = await organizerService.getOrganizerById(
                req.body.organizadorId
            )

            if (!organizer) {
                return res.status(404).send("Organizador no encontrado")
            }
        }

        await eventService.updateEvent(id, req.body)

        const evento = await eventService.getEventById(id)

        res.send(eventDetailView.eventoDetalle(evento))
    } catch (error) {
        console.error(error)
        res.status(500).send("Error al editar el evento")
    }
}

export async function eliminarEventoForm(req, res) {
    try {
        const id = req.params.id

        if (!ObjectId.isValid(id)) {
            return res.status(400).send("ID inválido")
        }

        const evento = await eventService.getEventById(id)

        if (!evento) {
            return res.status(404).send("Evento no encontrado")
        }

        res.send(eventFormView.eliminarEventoForm(evento))
    } catch (error) {
        console.error(error)
        res.status(500).send("Error al cargar el formulario")
    }
}

export async function eliminarEvento(req, res) {
    try {
        const id = req.params.id

        if (!ObjectId.isValid(id)) {
            return res.status(400).send("ID inválido")
        }

        const result = await eventService.deleteEvent(id)

        if (result.deletedCount === 0) {
            return res.status(404).send("Evento no encontrado")
        }

        res.send(`
            <h2>Evento eliminado correctamente</h2>
            <a href="/events">Volver a eventos</a>
        `)
    } catch (error) {
        console.error(error)
        res.status(500).send("Error al eliminar el evento")
    }
}

export async function guardarEvento(req, res) {
    try {
        const organizer = await eventService.getOrganizerByName(
            req.body.organizador
        )

        if (!organizer) {
            return res.status(404).send("Organizador no encontrado")
        }

        const evento = {
            ...req.body,
            organizadorId: organizer._id.toString()
        }

        delete evento.organizador

        const nuevoEvento = await eventService.createEvent(evento)

        res.send(eventView.listadoEventos([nuevoEvento]))
    } catch (error) {
        console.error(error)
        res.status(500).send("Error al guardar el evento")
    }
}

export async function getEventById(req, res) {
    try {
        const id = req.params.id

        if (!ObjectId.isValid(id)) {
            return res.status(400).send("ID inválido")
        }

        const evento = await eventService.getEventById(id)

        if (!evento) {
            return res.status(404).send("Evento no encontrado")
        }

        res.send(eventDetailView.eventoDetalle(evento))
    } catch (error) {
        console.error(error)
        res.status(500).send("Error al obtener el evento")
    }
}

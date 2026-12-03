export function validateEvent(event) {
    const requiredFields = [
        "nombre",
        "artista",
        "descripcion",
        "genero",
        "zona",
        "fecha",
        "lugar",
        "organizadorId"
    ]

    if (!event || typeof event !== "object") {
        return "Los datos del evento no son válidos"
    }

    for (const field of requiredFields) {
        if (
            typeof event[field] !== "string" ||
            !event[field].trim()
        ) {
            return "Completá todos los campos obligatorios"
        }
    }

    if (event.nombre.trim().length < 3) {
        return "El nombre del evento debe tener al menos 3 caracteres"
    }

    if (event.imagen !== undefined && typeof event.imagen !== "string") {
        return "La imagen debe ser un texto válido"
    }

    if (event.link !== undefined && typeof event.link !== "string") {
        return "El enlace de entradas debe ser un texto válido"
    }

    return null
}
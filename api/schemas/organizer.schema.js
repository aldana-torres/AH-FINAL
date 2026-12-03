export function validateOrganizer(organizer) {
    if (!organizer || typeof organizer !== "object") {
        return "Los datos del organizador no son válidos"
    }

    if (
        typeof organizer.nombre !== "string" ||
        !organizer.nombre.trim()
    ) {
        return "El nombre del organizador es obligatorio"
    }

    if (organizer.nombre.trim().length < 3) {
        return "El nombre del organizador debe tener al menos 3 caracteres"
    }

    return null
}
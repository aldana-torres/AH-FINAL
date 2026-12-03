export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3333"

export async function obtenerEventos() {
    try {
        const respuesta = await fetch(`${API_URL}/api/events`)

        if (!respuesta.ok) {
            throw new Error("No se pudieron obtener los eventos")
        }

        const eventos = await respuesta.json()

        return eventos

    } catch (error) {
        console.error("Error al obtener eventos:", error)
        throw error
    }
    
}

export async function obtenerOrganizadores() {
    try {
        const respuesta = await fetch(`${API_URL}/api/organizers`)

        if (!respuesta.ok) {
            throw new Error("No se pudieron obtener los organizadores")
        }

        const organizadores = await respuesta.json()

        return organizadores

    } catch (error) {
        console.error("Error al obtener organizadores:", error)
        throw error
    }
}

export async function crearEvento(evento) {
    const token = localStorage.getItem("token")

    const respuesta = await fetch(`${API_URL}/api/events`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(evento)
    })

    const datos = await respuesta.json()

    if (!respuesta.ok) {
        throw new Error(datos.message || "No se pudo crear el evento")
    }

    return datos
}

export async function actualizarEvento(id, evento) {
    const token = localStorage.getItem("token")

    const respuesta = await fetch(`${API_URL}/api/events/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(evento)
    })

    const datos = await respuesta.json()

    if (!respuesta.ok) {
        throw new Error(datos.message || "No se pudo actualizar el evento")
    }

    return datos
}

export async function eliminarEvento(id) {
    const token = localStorage.getItem("token")

    const respuesta = await fetch(`${API_URL}/api/events/${id}`, {
        method: "DELETE",
        headers: {
            "Authorization": `Bearer ${token}`
        }
    })

    const datos = await respuesta.json()

    if (!respuesta.ok) {
        throw new Error(datos.message || "No se pudo eliminar el evento")
    }

    return datos
}

export async function obtenerEventoPorId(id) {
    const respuesta = await fetch(`${API_URL}/api/events/${id}`)

    const datos = await respuesta.json()

    if (!respuesta.ok) {
        throw new Error(datos.message || "No se pudo obtener el evento")
    }

    return datos
}

export async function crearOrganizador(organizador) {
    const respuesta = await fetch(`${API_URL}/api/organizers`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify(organizador)
    })

    const datos = await respuesta.json()

    if (!respuesta.ok) {
        throw new Error(datos.message || "Error al crear el organizador")
    }

    return datos
}

export async function actualizarOrganizador(id, organizador) {
    const respuesta = await fetch(`${API_URL}/api/organizers/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify(organizador)
    })

    const datos = await respuesta.json()

    if (!respuesta.ok) {
        throw new Error(datos.message || "Error al actualizar el organizador")
    }

    return datos
}

export async function eliminarOrganizador(id) {
    const respuesta = await fetch(`${API_URL}/api/organizers/${id}`, {
        method: "DELETE",
        headers: {
            "Authorization": `Bearer ${localStorage.getItem("token")}`
        }
    })

    const datos = await respuesta.json()

    if (!respuesta.ok) {
        throw new Error(datos.message || "Error al eliminar el organizador")
    }

    return datos
}


export async function obtenerUsuarios() {
    const respuesta = await fetch(`${API_URL}/api/users`, {
        headers: {
            "Authorization": `Bearer ${localStorage.getItem("token")}`
        }
    })

    const datos = await respuesta.json()

    if (!respuesta.ok) {
        throw new Error(datos.message || "Error al obtener usuarios")
    }

    return datos
}

export async function obtenerUsuarioPorId(id) {
    const respuesta = await fetch(`${API_URL}/api/users/${id}`, {
        headers: {
            "Authorization": `Bearer ${localStorage.getItem("token")}`
        }
    })

    const datos = await respuesta.json()

    if (!respuesta.ok) {
        throw new Error(datos.message || "Error al obtener el usuario")
    }

    return datos
}

export async function actualizarUsuario(id, usuario) {
    const respuesta = await fetch(`${API_URL}/api/users/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify(usuario)
    })

    const datos = await respuesta.json()

    if (!respuesta.ok) {
        throw new Error(datos.message || "Error al actualizar el usuario")
    }

    return datos
}

export async function eliminarUsuario(id) {
    const respuesta = await fetch(`${API_URL}/api/users/${id}`, {
        method: "DELETE",
        headers: {
            "Authorization": `Bearer ${localStorage.getItem("token")}`
        }
    })

    const datos = await respuesta.json()

    if (!respuesta.ok) {
        throw new Error(datos.message || "Error al eliminar el usuario")
    }

    return datos
}


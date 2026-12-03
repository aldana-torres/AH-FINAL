import { useEffect, useState } from "react"
import {
    crearEvento,
    obtenerOrganizadores
} from "../services/api"

function AgregarEvento() {
    const [organizadores, setOrganizadores] = useState([])

    const [evento, setEvento] = useState({
        nombre: "",
        artista: "",
        descripcion: "",
        genero: "",
        zona: "",
        fecha: "",
        lugar: "",
        imagen: "",
        link: "",
        organizadorId: ""
    })

    const [mensaje, setMensaje] = useState("")
    const [error, setError] = useState("")

    useEffect(() => {
        async function cargarOrganizadores() {
            try {
                const datos = await obtenerOrganizadores()
                setOrganizadores(datos)
            } catch (error) {
                setError("No se pudieron cargar los organizadores.")
            }
        }

        cargarOrganizadores()
    }, [])

    function manejarCambio(e) {
        const { name, value } = e.target

        setEvento({
            ...evento,
            [name]: value
        })
    }


async function manejarEnvio(e) {
    e.preventDefault()
    setMensaje("")
    setError("")

    const camposObligatorios = [
        evento.nombre,
        evento.artista,
        evento.descripcion,
        evento.genero,
        evento.zona,
        evento.fecha,
        evento.lugar,
        evento.organizadorId
    ]

    if (camposObligatorios.some(campo => !campo.trim())) {
        setError("Completá todos los campos obligatorios.")
        return
    }

    if (evento.nombre.trim().length < 3) {
        setError("El nombre del evento debe tener al menos 3 caracteres.")
        return
    }

    try {
        await crearEvento({
            ...evento,
            nombre: evento.nombre.trim(),
            artista: evento.artista.trim(),
            descripcion: evento.descripcion.trim(),
            genero: evento.genero.trim(),
            zona: evento.zona.trim(),
            lugar: evento.lugar.trim()
        })

        setMensaje("¡Evento creado correctamente!")

        setEvento({
            nombre: "",
            artista: "",
            descripcion: "",
            genero: "",
            zona: "",
            fecha: "",
            lugar: "",
            imagen: "",
            link: "",
            organizadorId: ""
        })
    } catch (error) {
        setError(error.message)
    }
}


    return (
        <main className="pagina-formulario">
            <h1>Agregar evento</h1>
            <p>Completá los datos para publicar un nuevo evento.</p>

            <form onSubmit={manejarEnvio}>
                <input
                    type="text"
                    name="nombre"
                    placeholder="Nombre del evento"
                    value={evento.nombre}
                    onChange={manejarCambio}
                    required
                />

                <input
                    type="text"
                    name="artista"
                    placeholder="Artista"
                    value={evento.artista}
                    onChange={manejarCambio}
                    required
                />

                <textarea
                    name="descripcion"
                    placeholder="Descripción del evento"
                    value={evento.descripcion}
                    onChange={manejarCambio}
                    required
                />

                <input
                    type="text"
                    name="genero"
                    placeholder="Género musical"
                    value={evento.genero}
                    onChange={manejarCambio}
                    required
                />

                <input
                    type="text"
                    name="zona"
                    placeholder="Zona"
                    value={evento.zona}
                    onChange={manejarCambio}
                    required
                />

                <input
                    type="date"
                    name="fecha"
                    value={evento.fecha}
                    onChange={manejarCambio}
                    required
                />

                <input
                    type="text"
                    name="lugar"
                    placeholder="Lugar del evento"
                    value={evento.lugar}
                    onChange={manejarCambio}
                    required
                />

                <input
                    type="text"
                    name="imagen"
                    placeholder="Ej: /img/alexturner.jpg"
                    value={evento.imagen}
                    onChange={manejarCambio}
                />

                <input
                    type="url"
                    name="link"
                    placeholder="Enlace de entradas"
                    value={evento.link}
                    onChange={manejarCambio}
                />

                <select
                    name="organizadorId"
                    value={evento.organizadorId}
                    onChange={manejarCambio}
                    required
                >
                    <option value="">Seleccioná un organizador</option>

                    {organizadores.map((organizador) => (
                        <option
                            key={organizador._id}
                            value={organizador._id}
                        >
                            {organizador.nombre}
                        </option>
                    ))}
                </select>

                <button type="submit">Crear evento</button>

                {mensaje && (
                    <p className="mensaje-exito">{mensaje}</p>
                )}

                {error && (
                    <p className="mensaje-error">{error}</p>
                )}
            </form>
        </main>
    )
}

export default AgregarEvento

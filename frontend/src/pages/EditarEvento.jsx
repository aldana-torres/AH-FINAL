import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import {
    obtenerEventoPorId,
    obtenerOrganizadores,
    actualizarEvento
} from "../services/api"

function EditarEvento() {
    const { id } = useParams()
    const navigate = useNavigate()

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

    const [organizadores, setOrganizadores] = useState([])
    const [cargando, setCargando] = useState(true)
    const [mensaje, setMensaje] = useState("")
    const [error, setError] = useState("")

    useEffect(() => {
        async function cargarDatos() {
            try {
                const [datosEvento, datosOrganizadores] = await Promise.all([
                    obtenerEventoPorId(id),
                    obtenerOrganizadores()
                ])

                setEvento({
                    nombre: datosEvento.nombre || "",
                    artista: datosEvento.artista || "",
                    descripcion: datosEvento.descripcion || "",
                    genero: datosEvento.genero || "",
                    zona: datosEvento.zona || "",
                    fecha: datosEvento.fecha
                        ? datosEvento.fecha.slice(0, 10)
                        : "",
                    lugar: datosEvento.lugar || "",
                    imagen: datosEvento.imagen || "",
                    link: datosEvento.link || "",
                    organizadorId: datosEvento.organizadorId || ""
                })

                setOrganizadores(datosOrganizadores)
            } catch (error) {
                setError(error.message)
            } finally {
                setCargando(false)
            }
        }

        cargarDatos()
    }, [id])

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
        await actualizarEvento(id, {
            ...evento,
            nombre: evento.nombre.trim(),
            artista: evento.artista.trim(),
            descripcion: evento.descripcion.trim(),
            genero: evento.genero.trim(),
            zona: evento.zona.trim(),
            lugar: evento.lugar.trim()
        })

        setMensaje("¡Evento actualizado correctamente!")

        setTimeout(() => {
            navigate("/eventos")
        }, 1500)
    } catch (error) {
        setError(error.message)
    }
}


    if (cargando) {
        return <p>Cargando evento...</p>
    }

    if (error && !evento.nombre) {
        return <p className="mensaje-error">{error}</p>
    }

    return (
        <main className="pagina-formulario">
            <h1>Editar evento</h1>
            <p>Modificá la información del evento.</p>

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

                <button type="submit">Guardar cambios</button>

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

export default EditarEvento

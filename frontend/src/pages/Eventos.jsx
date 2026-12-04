
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import {
    obtenerEventos,
    eliminarEvento
} from "../services/api"

function Eventos() {
    const { usuario } = useAuth()
    console.log("ROL DEL USUARIO:", usuario?.rol)
    console.log("DATOS DEL USUARIO:", JSON.stringify(usuario, null, 2))

    const [eventos, setEventos] = useState([])
    const [cargando, setCargando] = useState(true)
    const [error, setError] = useState("")
    const [mensaje, setMensaje] = useState("")
    const [eventoAEliminar, setEventoAEliminar] = useState(null)

    async function cargarEventos() {
        try {
            const datos = await obtenerEventos()
            setEventos(datos)
        } catch (error) {
            setError("No se pudieron cargar los eventos.")
        } finally {
            setCargando(false)
        }
    }

    useEffect(() => {
        cargarEventos()
    }, [])

async function manejarEliminar(id) {
    try {
        await eliminarEvento(id)

        setEventos(eventosActuales =>
            eventosActuales.filter(evento => evento._id !== id)
        )

        setMensaje("Evento eliminado correctamente.")
        setError("")
    } catch (error) {
        setError(error.message || "No se pudo eliminar el evento.")
    } finally {
        setEventoAEliminar(null)
    }
}

    if (cargando) {
        return <h2>Cargando eventos...</h2>
    }

    if (error && eventos.length === 0) {
        return <p>{error}</p>
    }

    return (
        <main className="pagina-eventos">
            <h1>Próximos eventos</h1>
            <p>Descubrí los recitales y festivales que se vienen.</p>

            {mensaje && (
                <p className="mensaje-exito">{mensaje}</p>
            )}

            {error && (
                <p className="mensaje-error">{error}</p>
            )}

            <div className="eventos-listado">
                {eventos.length === 0 ? (
                    <p>No hay eventos disponibles.</p>
                ) : (
                    eventos.map((evento) => (
                        <article
                            key={evento._id}
                            className="evento-card"
                        >
                            {evento.imagen && (
                                <img
                                    src={evento.imagen}
                                    alt={evento.nombre}
                                    className="evento-imagen"
                                />
                            )}

                            <div className="evento-info">
                                <span className="evento-genero">
                                    {evento.genero || "Música"}
                                </span>

                                <h2>
                                    {evento.nombre || evento.artista || "Evento musical"}
                                </h2>

                                <p>🎤 {evento.artista}</p>
                                <p>📅 {evento.fecha}</p>
                                <p>📍 {evento.lugar}</p>
                                <p>Zona: {evento.zona}</p>
                                <p>{evento.descripcion}</p>

                                {evento.link && (
                                    usuario ? (
                                        <a
                                            href={evento.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn-comprar"
                                        >
                                            Comprar entradas
                                        </a>
                                    ) : (
                                        <Link to="/login" className="btn-comprar">
                                            Comprar entradas
                                        </Link>
                                    )
                                )}
                            </div>

                            {usuario?.rol === "admin" && (
                                <div className="evento-acciones">
                                    <Link
                                        to={`/editar-evento/${evento._id}`}
                                        className="btn-accion btn-editar"
                                    >
                                        Editar
                                    </Link>

                                    <button
                                        type="button"
                                        className="btn-accion btn-eliminar"
                                        onClick={() => setEventoAEliminar(evento)}
                                    >
                                        Eliminar
                                    </button>
                                </div>
                            )}
                        </article>
                    ))
                )}
            </div>

            {eventoAEliminar && (
            <div className="modal-overlay">
                <div className="modal-confirmacion">
                    <h2>Eliminar evento</h2>

                    <p>
                        ¿Estás segura de que querés eliminar
                        este evento?
                    </p>

                    <div className="modal-acciones">
                        <button
                            className="btn-modal-cancelar"
                            onClick={() => setEventoAEliminar(null)}
                        >
                            Cancelar
                        </button>

                        <button
                            className="btn-modal-eliminar"
                            onClick={() => manejarEliminar(eventoAEliminar._id)}
                        >
                            Eliminar
                        </button>
                    </div>
                </div>
            </div>
        )}
        </main>
    )
}

export default Eventos

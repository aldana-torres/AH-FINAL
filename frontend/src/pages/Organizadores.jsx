import { useEffect, useState } from "react"
import { useAuth } from "../context/AuthContext"
import {
    obtenerOrganizadores,
    crearOrganizador,
    actualizarOrganizador,
    eliminarOrganizador
} from "../services/api"

function Organizadores() {
    const { usuario } = useAuth()

    const [organizadores, setOrganizadores] = useState([])
    const [cargando, setCargando] = useState(true)
    const [error, setError] = useState("")
    const [mensaje, setMensaje] = useState("")
    const [nombre, setNombre] = useState("")
    const [editando, setEditando] = useState(null)
    const [organizadorAEliminar, setOrganizadorAEliminar] = useState(null)

    async function cargarOrganizadores() {
        try {
            const datos = await obtenerOrganizadores()
            setOrganizadores(datos)
            setError("")
        } catch {
            setError("No se pudieron cargar los organizadores.")
        } finally {
            setCargando(false)
        }
    }

    useEffect(() => {
        cargarOrganizadores()
    }, [])

    async function guardarOrganizador(e) {
        e.preventDefault()
        setError("")
        setMensaje("")

        const nombreLimpio = nombre.trim()

        if (!nombreLimpio) {
            setError("El nombre del organizador es obligatorio.")
            return
        }

        if (nombreLimpio.length < 3) {
            setError("El nombre debe tener al menos 3 caracteres.")
            return
        }

        try {
            if (editando) {
                await actualizarOrganizador(editando, {
                    nombre: nombreLimpio
                })
                setMensaje("Organizador actualizado correctamente.")
            } else {
                await crearOrganizador({
                    nombre: nombreLimpio
                })
                setMensaje("Organizador agregado correctamente.")
            }

            setNombre("")
            setEditando(null)
            await cargarOrganizadores()
        } catch (error) {
            setError(error.message)
        }
    }

    function prepararEdicion(organizador) {
        setEditando(organizador._id)
        setNombre(organizador.nombre)
        setMensaje("")
        setError("")
    }

async function borrarOrganizador(id) {
    try {
        setError("")
        setMensaje("")

        await eliminarOrganizador(id)

        setMensaje("Organizador eliminado correctamente.")
        await cargarOrganizadores()
    } catch (error) {
        setError(error.message)
    } finally {
        setOrganizadorAEliminar(null)
    }
}

    function cancelarEdicion() {
        setEditando(null)
        setNombre("")
        setError("")
        setMensaje("")
    }

    if (cargando) {
        return <p>Cargando organizadores...</p>
    }

    return (
        <main className="pagina-eventos pagina-organizadores">
            <h1>Organizadores</h1>
            <p>Conocé quiénes hacen posibles los eventos musicales.</p>

            {error && <p className="mensaje-error">{error}</p>}
            {mensaje && <p className="mensaje-exito">{mensaje}</p>}

            {usuario && (
                <form
                    className="organizador-formulario"
                    onSubmit={guardarOrganizador}
                >
                    <h2>
                        {editando
                            ? "Editar organizador"
                            : "Agregar organizador"}
                    </h2>

                    <input
                        type="text"
                        placeholder="Nombre del organizador"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        required
                    />

                    <div className="organizador-formulario-acciones">
                        <button type="submit" className="btn-accion btn-editar">
                            {editando ? "Guardar cambios" : "Agregar organizador"}
                        </button>

                        {editando && (
                            <button
                                type="button"
                                className="btn-accion btn-eliminar"
                                onClick={cancelarEdicion}
                            >
                                Cancelar
                            </button>
                        )}
                    </div>
                </form>
            )}

            <div className="eventos-listado">
                {organizadores.map((organizador) => (
                    <article className="evento-card organizador-card" key={organizador._id}>
                        <h2>{organizador.nombre}</h2>

                        {usuario?.rol === "admin" && (
                            <div className="evento-acciones">
                                <button
                                    type="button"
                                    className="btn-accion btn-editar"
                                    onClick={() => prepararEdicion(organizador)}
                                >
                                    Editar
                                </button>

                                <button
                                    type="button"
                                    className="btn-accion btn-eliminar"
                                    onClick={() => setOrganizadorAEliminar(organizador)}
                                >
                                    Eliminar
                                </button>
                            </div>
                        )}
                    </article>
                ))}
            </div>

            {organizadorAEliminar && (
            <div className="modal-overlay">
                <div className="modal-confirmacion">
                    <h2>Eliminar organizador</h2>

                    <p>
                        ¿Estás segura de que querés eliminar
                        este organizador?
                    </p>

                    <div className="modal-acciones">
                        <button
                            className="btn-modal-cancelar"
                            onClick={() => setOrganizadorAEliminar(null)}
                        >
                            Cancelar
                        </button>

                        <button
                            className="btn-modal-eliminar"
                            onClick={() => borrarOrganizador(organizadorAEliminar._id)}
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

export default Organizadores

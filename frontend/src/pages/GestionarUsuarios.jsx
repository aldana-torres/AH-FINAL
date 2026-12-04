import { useEffect, useState } from "react"
import {
    obtenerUsuarios,
    actualizarUsuario,
    eliminarUsuario
} from "../services/api"

function GestionarUsuarios() {
    const [usuarios, setUsuarios] = useState([])
    const [cargando, setCargando] = useState(true)
    const [error, setError] = useState("")
    const [mensaje, setMensaje] = useState("")
    const [editando, setEditando] = useState(null)
    const [nombre, setNombre] = useState("")
    const [email, setEmail] = useState("")
    const [rol, setRol] = useState("usuario")

    async function cargarUsuarios() {
        try {
            const datos = await obtenerUsuarios()
            setUsuarios(datos)
            setError("")
        } catch (error) {
            setError(error.message)
        } finally {
            setCargando(false)
        }
    }

    useEffect(() => {
        cargarUsuarios()
    }, [])

    function prepararEdicion(usuario) {
        setEditando(usuario._id)
        setNombre(usuario.nombre)
        setEmail(usuario.email)
        setRol(usuario.rol || "usuario")
        setMensaje("")
        setError("")
    }

    async function guardarUsuario(e) {
        e.preventDefault()
        setError("")
        setMensaje("")

        try {
            await actualizarUsuario(editando, {
                nombre,
                email,
                rol
            })

            setMensaje("Usuario actualizado correctamente.")
            cancelarEdicion()
            await cargarUsuarios()
        } catch (error) {
            setError(error.message)
        }
    }

    function cancelarEdicion() {
        setEditando(null)
        setNombre("")
        setEmail("")
        setRol("usuario")
    }

    async function borrarUsuario(id) {
        const confirmar = window.confirm(
            "¿Estás seguro de que querés eliminar este usuario?"
        )

        if (!confirmar) return

        try {
            await eliminarUsuario(id)
            setMensaje("Usuario eliminado correctamente.")
            setError("")
            await cargarUsuarios()
        } catch (error) {
            setError(error.message)
        }
    }

    if (cargando) return <p>Cargando usuarios...</p>

    return (
        <main className="pagina-eventos pagina-usuarios">
            <h1>Gestionar usuarios</h1>
            <p>Administrá las cuentas y los permisos de los usuarios.</p>

            {error && <p className="mensaje-error">{error}</p>}
            {mensaje && <p className="mensaje-exito">{mensaje}</p>}

            {editando && (
            <form onSubmit={guardarUsuario} className="formulario-usuario">
                <h2>Editar usuario</h2>

                <div className="campo-usuario">
                    <label>Nombre</label>
                    <input
                        type="text"
                        value={nombre}
                        onChange={e => setNombre(e.target.value)}
                        required
                    />
                </div>

                <div className="campo-usuario">
                    <label>Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className="campo-usuario">
                    <label>Rol</label>
                    <select
                        value={rol}
                        onChange={e => setRol(e.target.value)}
                    >
                        <option value="usuario">Usuario</option>
                        <option value="admin">Administrador</option>
                    </select>
                </div>

                <div className="acciones-formulario-usuario">
                    <button type="submit">Guardar cambios</button>
                    <button type="button" onClick={cancelarEdicion}>
                        Cancelar
                    </button>
                </div>
            </form>
        )}

            <div className="eventos-listado">
                {usuarios.map(usuario => (
                    <article className="tarjeta-usuario" key={usuario._id}>
                        <h2>{usuario.nombre}</h2>
                        <p><strong>Email:</strong> {usuario.email}</p>
                        <p>
                            <strong>Rol:</strong>{" "}
                            {usuario.rol === "admin" ? "Administrador" : "Usuario"}
                        </p>

                        <div className="evento-acciones">
                            <button
                                type="button"
                                className="btn-accion btn-editar"
                                onClick={() => prepararEdicion(usuario)}
                            >
                                Editar
                            </button>

                            <button
                                type="button"
                                className="btn-accion btn-eliminar"
                                onClick={() => borrarUsuario(usuario._id)}
                            >
                                Eliminar
                            </button>
                        </div>
                    </article>
                ))}
            </div>
        </main>
    )
}

export default GestionarUsuarios

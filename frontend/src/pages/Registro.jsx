import { useState } from "react"
import { Link } from "react-router-dom"
import { API_URL } from "../services/api"

function Registro() {
    const [nombre, setNombre] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [mensaje, setMensaje] = useState("")
    const [error, setError] = useState("")

    async function manejarRegistro(e) {
        e.preventDefault()
        setMensaje("")
        setError("")

        try {
            const respuesta = await fetch(
                `${API_URL}/api/users/register`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        nombre,
                        email,
                        password
                    })
                }
            )

            const datos = await respuesta.json()

            if (!respuesta.ok) {
                throw new Error(datos.message)
            }

            setMensaje("¡Registro exitoso! Ya podés iniciar sesión.")
            setNombre("")
            setEmail("")
            setPassword("")

        } catch (error) {
            setError(error.message || "No se pudo completar el registro.")
        }
    }

    return (
        <main className="pagina-formulario">
            <h1>Crear cuenta</h1>
            <p>Registrate para descubrir eventos musicales.</p>

            <form onSubmit={manejarRegistro}>
                <input
                    type="text"
                    placeholder="Nombre"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder="Correo electrónico"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Contraseña (mínimo 8 caracteres)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    minLength={8}
                    required
                />

                <button type="submit">Registrarme</button>

                {mensaje && (
                    <div>
                        <p className="mensaje-exito">{mensaje}</p>
                        <Link to="/login">Iniciar sesión</Link>
                    </div>
                )}

                {error && <p className="mensaje-error">{error}</p>}
            </form>
        </main>
    )
}

export default Registro

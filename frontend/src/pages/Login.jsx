import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { API_URL } from "../services/api"

function Login() {
    const { iniciarSesion } = useAuth()
    const navigate = useNavigate()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [mensaje, setMensaje] = useState("")
    const [error, setError] = useState("")

    async function manejarLogin(e) {
        e.preventDefault()
        setMensaje("")
        setError("")

        try {
            const respuesta = await fetch(
                `${API_URL}/api/users/login`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            )

            const datos = await respuesta.json()

            if (!respuesta.ok) {
                throw new Error(datos.message)
            }

            iniciarSesion(datos.user, datos.token)

            const perfil = await fetch(
                `${API_URL}/api/users/profile`,
                {
                    method: "GET",
                    headers: {
                        "Authorization": `Bearer ${datos.token}`
                    }
                }
            )

            const datosPerfil = await perfil.json()

            if (!perfil.ok) {
                throw new Error(datosPerfil.message)
            }

            console.log("Perfil autenticado:", datosPerfil)

            setMensaje("¡Inicio de sesión exitoso!")

            // Redirigir a la sección de eventos
            navigate("/eventos")

        } catch (error) {
            setError(error.message || "No se pudo iniciar sesión.")
        }
    }

    return (
        <main className="pagina-formulario">
            <h1>Iniciar sesión</h1>
            <p>Ingresá a tu cuenta para continuar.</p>

            <form onSubmit={manejarLogin}>
                <input
                    type="email"
                    placeholder="Correo electrónico"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit">Ingresar</button>

                {mensaje && <p className="mensaje-exito">{mensaje}</p>}
                {error && <p className="mensaje-error">{error}</p>}
            </form>
        </main>
    )
}

export default Login

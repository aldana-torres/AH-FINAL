import { useAuth } from "../context/AuthContext"

function Perfil() {
    const { usuario } = useAuth()

    return (
        <main className="pagina-formulario">
            <h1>Mi perfil</h1>

            <p>Bienvenido/a a tu cuenta.</p>

            <div className="perfil-info">
                <p>
                    <strong>Nombre:</strong> {usuario.nombre}
                </p>

                <p>
                    <strong>Correo electrónico:</strong> {usuario.email}
                </p>
            </div>
        </main>
    )
}

export default Perfil
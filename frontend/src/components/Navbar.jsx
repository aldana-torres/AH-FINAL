import { Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

function Navbar() {
    const { usuario, cerrarSesion } = useAuth()

    const esAdmin = usuario?.rol === "admin"

    return (
        <nav className="navbar">
            <h2 className="logo">Eventos Musicales</h2>

            <div className="nav-links">
                <Link to="/">Inicio</Link>
                <Link to="/eventos">Eventos</Link>

                {esAdmin && (
                    <Link to="/organizadores">Organizadores</Link>
                )}

                {esAdmin && (
                    <Link to="/gestionar-usuarios">
                        Gestionar usuarios
                    </Link>
                )}
            </div>

            <div className="nav-buttons">
                {usuario ? (
                    <>
                        <Link className="btn-login" to="/perfil">
                            Mi perfil
                        </Link>

                        {esAdmin && (
                            <Link className="btn-login" to="/agregar-evento">
                                Agregar evento
                            </Link>
                        )}

                        <button
                            className="btn-registro"
                            onClick={cerrarSesion}
                        >
                            Cerrar sesión
                        </button>
                    </>
                ) : (
                    <>
                        <Link className="btn-login" to="/login">
                            Iniciar sesión
                        </Link>

                        <Link className="btn-registro" to="/registro">
                            Registrarse
                        </Link>
                    </>
                )}
            </div>
        </nav>
    )
}

export default Navbar

import "./App.css"
import Navbar from "./components/Navbar"
import Inicio from "./pages/Inicio"
import Eventos from "./pages/Eventos"
import Organizadores from "./pages/Organizadores"
import Registro from "./pages/Registro"
import Login from "./pages/Login"
import Perfil from "./pages/Perfil"
import RutaProtegida from "./components/RutaProtegida"
import { Routes, Route, Navigate } from "react-router-dom"
import { AuthProvider, useAuth } from "./context/AuthContext"
import AgregarEvento from "./pages/AgregarEvento"
import EditarEvento from "./pages/EditarEvento"
import GestionarUsuarios from "./pages/GestionarUsuarios"

// Protección exclusiva para administradores
function RutaAdmin({ children }) {
    const { usuario } = useAuth()

    if (!usuario) {
        return <Navigate to="/login" replace />
    }

    if (usuario.rol !== "admin") {
        return <Navigate to="/" replace />
    }

    return children
}

function App() {
    return (
        <AuthProvider>
            <div className="contenedor">
                <Navbar />

                <Routes>
                    <Route path="/" element={<Inicio />} />
                    <Route path="/eventos" element={<Eventos />} />
        
                    <Route
                        path="/organizadores"
                        element={
                            <RutaAdmin>
                                <Organizadores />
                            </RutaAdmin>
                        }
                    />
                    <Route
                        path="/gestionar-usuarios"
                        element={
                            <RutaAdmin>
                                <GestionarUsuarios />
                            </RutaAdmin>
                        }
                    />

                    <Route path="/registro" element={<Registro />} />
                    <Route path="/login" element={<Login />} />

                    <Route
                        path="/perfil"
                        element={
                            <RutaProtegida>
                                <Perfil />
                            </RutaProtegida>
                        }
                    />

                    
                    <Route
                        path="/agregar-evento"
                        element={
                            <RutaAdmin>
                                <AgregarEvento />
                            </RutaAdmin>
                        }
                    />

                    <Route
                        path="/editar-evento/:id"
                        element={
                            <RutaAdmin>
                                <EditarEvento />
                            </RutaAdmin>
                        }
                    />

                </Routes>
            </div>
        </AuthProvider>
    )
}

export default App

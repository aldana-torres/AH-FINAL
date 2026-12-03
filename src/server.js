import "dotenv/config"
import app from "./app.js"
import { connectDB } from "./db.js"

const PORT = process.env.PORT || 3333

const startServer = async () => {
    try {
        await connectDB()

        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Servidor funcionando en el puerto ${PORT}`)
        })

    } catch (error) {
        console.error("No se pudo iniciar el servidor:", error)
        process.exit(1)
    }
}

startServer()

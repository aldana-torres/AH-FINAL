import express from "express"
import cors from "cors"

import eventsApiRouter from "../api/routes/events.routes.js"
import usersApiRouter from "../api/routes/users.routes.js"
import organizersApiRouter from "../api/routes/organizers.routes.js"
import eventsRouter from "../routes/events.routes.js"

const app = express()

// Direcciones autorizadas para conectarse al backend
const allowedOrigins = [
    "http://localhost:5173",
    process.env.FRONTEND_URL
].filter(Boolean)

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true)
        }

        return callback(new Error("Origen no permitido por CORS"))
    }
}))

app.use(express.static("public"))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Páginas tradicionales del backend
app.use(eventsRouter)

// API REST
app.use(eventsApiRouter)
app.use(organizersApiRouter)
app.use(usersApiRouter)

export default app

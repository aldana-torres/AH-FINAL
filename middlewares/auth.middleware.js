import jwt from "jsonwebtoken"

export function verifyToken(req, res, next) {
    try {
        const authHeader = req.headers.authorization

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "No se proporcionó un token"
            })
        }

        const token = authHeader.split(" ")[1]

        if (!process.env.JWT_SECRET) {
            console.error("JWT_SECRET no está configurada")

            return res.status(500).json({
                message: "Error de configuración del servidor"
            })
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        )

        req.user = decoded

        next()

    } catch (error) {
        return res.status(401).json({
            message: "Token inválido o vencido"
        })
    }
}

// Verificar que el usuario sea administrador
export function verifyAdmin(req, res, next) {
    if (req.user?.rol !== "admin") {
        return res.status(403).json({
            message: "No tenés permisos para realizar esta acción"
        })
    }

    next()
}

import { createPage } from "../page/utils.js"

export function inicio() {
    let html = ""

    html += `
        <div class="text-center py-5">

            <h2 class="display-4 fw-bold">
                Eventos Musicales
            </h2>

            <p class="lead mt-3">
                Encontrá conciertos, festivales y eventos musicales
                de diferentes géneros.
            </p>

            <p class="mb-4">
                Explorá nuestros eventos y encontrá toda la información
                que necesitás: artistas, fechas, lugares y entradas.
            </p>

            <a href="/events" class="btn btn-primary btn-lg">
                Ver eventos
            </a>

        </div>
    `

    return createPage("Inicio", html)
}
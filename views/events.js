import { createPage } from "../page/utils.js"

export function listadoEventos(eventos) {
    let html = ""

    html += `
        <div class="d-flex justify-content-between align-items-center mb-4">
            <h2>Eventos musicales</h2>
            <a href="/events/nuevo" class="btn btn-success">+ Nuevo evento</a>
        </div>
    `

    html += `<div class="row g-4">`

    eventos.forEach(evento => {
        html += `
            <div class="col-12 col-md-6 col-lg-4">
                <div class="card h-100 shadow-sm">

                    <img 
                        src="${evento.imagen}" 
                        class="card-img-top"
                        alt="${evento.nombre}"
                        style="height: 220px; object-fit: cover;"
                    >

                    <div class="card-body">
                        <h3 class="card-title">${evento.nombre}</h3>

                        <p class="card-text">
                            <strong>Artista:</strong> ${evento.artista}
                        </p>

                        <p class="card-text">
                            <strong>Género:</strong> ${evento.genero}
                        </p>

                        <p class="card-text">
                            <strong>Zona:</strong> ${evento.zona}
                        </p>

                        <p class="card-text">
                            <strong>Fecha:</strong> ${evento.fecha}
                        </p>

                        <p class="card-text">
                            <strong>Lugar:</strong> ${evento.lugar}
                        </p>
                    </div>

                    <div class="card-footer">

                        <a 
                            href="/events/${evento._id}" 
                            class="btn btn-secondary btn-sm"
                        >
                            Ver
                        </a>

                        <a 
                            href="/events/editar/${evento._id}" 
                            class="btn btn-warning btn-sm"
                        >
                            Editar
                        </a>

                        <a 
                            href="/events/eliminar/${evento._id}" 
                            class="btn btn-danger btn-sm"
                        >
                            Eliminar
                        </a>
                    </div>

                </div>
            </div>
        `
    })

    html += `</div>`

    return createPage("Eventos musicales", html)
}
import { createPage } from "../page/utils.js"

export function eventoDetalle(evento) {
    let html = ""

    html += `
        <div class="card shadow-sm">

            <div class="row g-0">

                <div class="col-md-5">
                    <img
                        src="${evento.imagen}"
                        class="img-fluid rounded-start h-100"
                        alt="${evento.nombre}"
                        style="object-fit: cover;"
                    >
                </div>

                <div class="col-md-7">
                    <div class="card-body">

                        <h2 class="card-title titulo-detalle-evento">${evento.nombre}</h2>

                        <p class="card-text">
                            <strong>Artista:</strong> ${evento.artista}
                        </p>

                        <p class="card-text">
                            <strong>Descripción:</strong> ${evento.descripcion}
                        </p>

                        <p class="card-text">
                            <strong>Género:</strong> ${evento.genero}
                        </p>

                        <p class="card-text">
                            <strong>Zona:</strong> ${evento.zona}
                        </p>

                        <p class="card-text">
                            <strong>Lugar:</strong> ${evento.lugar}
                        </p>

                        <p class="card-text">
                            <strong>Fecha:</strong> ${evento.fecha}
                        </p>
                        
                        <a
                            href="${evento.link}"
                            target="_blank"
                            class="btn btn-primary"
                        >
                            Comprar entradas
                        </a>

                        <a
                            href="/events"
                            class="btn btn-secondary"
                        >
                            Volver a eventos
                        </a>

                    </div>
                </div>

            </div>

        </div>
    `

    return createPage(evento.nombre, html)
}
import { createPage } from "../page/utils.js"


export function nuevoEventoForm(organizadores) {
    let html = `
        <div class="contenedor-editar-evento">

            <div class="encabezado-editar">
                <span class="etiqueta-editar">ADMINISTRACIÓN</span>
                <h2>Nuevo evento</h2>
                <p>Completá los datos para publicar un nuevo evento musical.</p>
            </div>

            <div class="card tarjeta-editar-evento">
                <div class="card-body">

                    <form action="/events/nuevo" method="post">

                        <div class="row g-4">

                            <div class="col-12 col-md-6">
                                <label class="form-label">Nombre del evento</label>
                                <input
                                    type="text"
                                    name="nombre"
                                    class="form-control"
                                >
                            </div>

                            <div class="col-12 col-md-6">
                                <label class="form-label">Artista</label>
                                <input
                                    type="text"
                                    name="artista"
                                    class="form-control"
                                >
                            </div>

                            <div class="col-12">
                                <label class="form-label">Descripción</label>
                                <textarea
                                    name="descripcion"
                                    class="form-control"
                                    rows="3"
                                ></textarea>
                            </div>

                            <div class="col-12 col-md-6">
                                <label class="form-label">Género musical</label>
                                <input
                                    type="text"
                                    name="genero"
                                    class="form-control"
                                >
                            </div>

                            <div class="col-12 col-md-6">
                                <label class="form-label">Zona</label>
                                <input
                                    type="text"
                                    name="zona"
                                    class="form-control"
                                >
                            </div>

                            <div class="col-12 col-md-6">
                                <label class="form-label">Lugar</label>
                                <input
                                    type="text"
                                    name="lugar"
                                    class="form-control"
                                >
                            </div>

                            <div class="col-12 col-md-6">
                                <label class="form-label">Fecha</label>
                                <input
                                    type="date"
                                    name="fecha"
                                    class="form-control"
                                >
                            </div>

                            <div class="col-12">
                                <label class="form-label">Imagen del evento</label>
                                <input
                                    type="text"
                                    name="imagen"
                                    class="form-control"
                                    placeholder="/img/nombre-imagen.jpg"
                                >
                            </div>

                            <div class="col-12">
                                <label class="form-label">Link de entradas</label>
                                <input
                                    type="text"
                                    name="link"
                                    class="form-control"
                                >
                            </div>

                            <div class="col-12">
                                <label class="form-label">Organizador</label>

                                <input
                                    type="text"
                                    name="organizador"
                                    class="form-control"
                                    list="organizadores"
                                    placeholder="Seleccioná o escribí un organizador"
                                    required
                                >

                                <datalist id="organizadores">
                                    ${organizadores.map(organizador => `
                                        <option value="${organizador.nombre}">
                                    `).join("")}
                                </datalist>
                            </div>

                        </div>

                        <div class="acciones-editar">

                            <button type="submit" class="btn btn-guardar">
                                Crear evento
                            </button>

                            <a href="/events" class="btn btn-cancelar">
                                Cancelar
                            </a>

                        </div>

                    </form>

                </div>
            </div>

        </div>
    `

    return createPage("Nuevo evento", html)
}

export function editarEventoForm(evento, organizers) {
    let html = `
        <div class="contenedor-editar-evento">

            <div class="encabezado-editar">
                <span class="etiqueta-editar">ADMINISTRACIÓN</span>
                <h2>Editar evento</h2>
                <p>Modificá la información de tu evento musical.</p>
            </div>

            <div class="card tarjeta-editar-evento">
                <div class="card-body">

                    <form action="/events/editar/${evento._id}" method="post">

                        <div class="row g-4">

                            <div class="col-12 col-md-6">
                                <label class="form-label">Nombre del evento</label>
                                <input
                                    type="text"
                                    name="nombre"
                                    value="${evento.nombre}"
                                    class="form-control"
                                    required
                                >
                            </div>

                            <div class="col-12 col-md-6">
                                <label class="form-label">Artista</label>
                                <input
                                    type="text"
                                    name="artista"
                                    value="${evento.artista}"
                                    class="form-control"
                                    required
                                >
                            </div>

                            <div class="col-12">
                                <label class="form-label">Descripción</label>
                                <textarea
                                    name="descripcion"
                                    class="form-control"
                                    rows="3"
                                    required
                                >${evento.descripcion}</textarea>
                            </div>

                            <div class="col-12 col-md-6">
                                <label class="form-label">Género musical</label>
                                <input
                                    type="text"
                                    name="genero"
                                    value="${evento.genero}"
                                    class="form-control"
                                    required
                                >
                            </div>

                            <div class="col-12 col-md-6">
                                <label class="form-label">Zona</label>
                                <input
                                    type="text"
                                    name="zona"
                                    value="${evento.zona}"
                                    class="form-control"
                                    required
                                >
                            </div>

                            <div class="col-12 col-md-6">
                                <label class="form-label">Lugar</label>
                                <input
                                    type="text"
                                    name="lugar"
                                    value="${evento.lugar}"
                                    class="form-control"
                                    required
                                >
                            </div>

                            <div class="col-12 col-md-6">
                                <label class="form-label">Fecha</label>
                                <input
                                    type="date"
                                    name="fecha"
                                    value="${evento.fecha}"
                                    class="form-control"
                                    required
                                >
                            </div>

                            <div class="col-12">
                                <label class="form-label">Imagen del evento</label>
                                <input
                                    type="text"
                                    name="imagen"
                                    value="${evento.imagen}"
                                    class="form-control"
                                >
                            </div>

                            <div class="col-12">
                                <label class="form-label">Link de entradas</label>
                                <input
                                    type="text"
                                    name="link"
                                    value="${evento.link}"
                                    class="form-control"
                                >
                            </div>

                            <div class="col-12">
                                <label class="form-label">Organizador</label>

                                <select
                                    name="organizadorId"
                                    class="form-select"
                                    required
                                >
                                    ${organizers.map(organizer => `
                                        <option
                                            value="${organizer._id}"
                                            ${evento.organizadorId == organizer._id ? "selected" : ""}
                                        >
                                            ${organizer.nombre}
                                        </option>
                                    `).join("")}
                                </select>
                            </div>

                        </div>

                        <div class="acciones-editar">
                            <button type="submit" class="btn btn-guardar">
                                Guardar cambios
                            </button>

                            <a href="/events" class="btn btn-cancelar">
                                Cancelar
                            </a>
                        </div>

                    </form>

                </div>
            </div>

        </div>
    `

    return createPage("Editar evento", html)
}


export function eliminarEventoForm(evento) {
    let html = ""

    html += `
        <div class="card shadow-sm">
            <div class="card-body">

                <h2 class="mb-4">Eliminar evento</h2>

                <p>
                    ¿Estás seguro de que querés eliminar este evento?
                </p>

                <div class="alert alert-warning">
                    <strong>${evento.nombre}</strong>
                    <br>
                    Artista: ${evento.artista}
                </div>

                <form action="/events/eliminar/${evento._id}" method="post">

                    <button type="submit" class="btn btn-danger">
                        Sí, eliminar
                    </button>

                    <a href="/events" class="btn btn-secondary">
                        Cancelar
                    </a>

                </form>

            </div>
        </div>
    `

    return createPage("Eliminar evento", html)
}
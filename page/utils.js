export function createPage(title, content) {
    let html = ""
    html += `<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">`
    html += `<link rel="stylesheet" href="/style.css">`

    html += `<head>`
    html += `<meta charset="UTF-8">`
    html += `<meta name="viewport" content="width=device-width, initial-scale=1.0">`
    html += `<title>${title}</title>`
    html += `</head>`
    html += `<body class="container py-4">`

    html += `
    <nav class="mb-4">
        <a href="/events" class="btn btn-primary">Todos</a>
        <a href="/events?genero=kpop" class="btn btn-secondary">K-pop</a>
        <a href="/events?genero=rock" class="btn btn-secondary">Rock</a>
        <a href="/events?genero=pop" class="btn btn-secondary">Pop</a>
        <a href="/events?genero=indie" class="btn btn-secondary">Indie</a>
    </nav>
    `
    
    html += content

    html += `</body>`
    html += `</html>`

    return html
}
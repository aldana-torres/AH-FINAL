import { Link } from "react-router-dom";

function Inicio() {
  return (
    <main className="pagina-inicio">
      <section className="presentacion">
        <h1>Descubrí la música en vivo</h1>

        <p>
          Encontrá recitales, festivales y tus artistas favoritos
          en un solo lugar.
        </p>

        <Link to="/eventos" className="btn-ver-eventos">
          Ver todos los eventos
        </Link>
      </section>

      <section className="eventos-destacados">
        <h2>Próximos eventos</h2>

        <p>
          Muy pronto vas a poder descubrir los próximos recitales
          y festivales.
        </p>
      </section>
    </main>
  )
}

export default Inicio;

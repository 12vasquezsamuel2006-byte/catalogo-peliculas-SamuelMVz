import { obtenerFavoritos } from "../utils/localStorage";

const PeliculasLista = ({ peliculas = [], onSelect, onDelete, onFavorito }) => {
  let favoritos = [];

  try {
    favoritos = obtenerFavoritos();
  } catch (error) {
    favoritos = [];
  }

  return (
    <div className="grid">
      {peliculas.map((peli) => {
        const esFavorito = favoritos.some(
          (f) => f.imdbID === peli.imdbID
        );

        return (
          <div className="card" key={peli.imdbID}>
            <img
              src={
                peli.Poster && peli.Poster !== "N/A"
                  ? peli.Poster
                  : `https://placehold.co/300x450/1c1c1c/ffffff?text=${encodeURIComponent(
                      peli.Title
                    )}`
              }
              alt={peli.Title}
              onClick={() => onSelect(peli.imdbID)}
              onError={(e) => {
                e.target.src = `https://placehold.co/300x450/1c1c1c/ffffff?text=${encodeURIComponent(
                  peli.Title
                )}`;
              }}
            />

            <h3>{peli.Title}</h3>
            <p>{peli.Year}</p>

            {onFavorito && (
              <button
                onClick={() => onFavorito(peli)}
                style={{
                  background: "transparent",
                  border: "none",
                  fontSize: "22px",
                  cursor: "pointer",
                }}
              >
                <span style={{ color: esFavorito ? "red" : "gray" }}>
                  {esFavorito ? "❤️" : "🤍"}
                </span>
              </button>
            )}

            {onDelete && (
              <button
                onClick={() => onDelete(peli.imdbID)}
                style={{
                  marginTop: "5px",
                  padding: "5px",
                  borderRadius: "5px",
                  border: "none",
                  background: "#444",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                Eliminar
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default PeliculasLista;
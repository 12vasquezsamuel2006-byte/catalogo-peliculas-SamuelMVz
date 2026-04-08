import { useState, useEffect } from "react";
import { obtenerFavoritos } from "../utils/localStorage";

const PeliculasLista = ({ peliculas = [], onSelect, onDelete, onFavorito }) => {
  const [favoritos, setFavoritos] = useState([]);

  useEffect(() => {
    setFavoritos(obtenerFavoritos());
  }, []);

  const handleFavoritoClick = (peli) => {
    onFavorito(peli);

   
    const nuevos = obtenerFavoritos();
    setFavoritos(nuevos);
  };

  return (
    <div className="grid">
      {peliculas.map((peli) => {
        const esFavorito = favoritos.some(
          (f) => f.imdbID === peli.imdbID
        );

        return (
          <div className="card" key={peli.imdbID}>
            <img
              src={peli.Poster}
              alt={peli.Title}
              onClick={() => onSelect(peli.imdbID)}
              onError={(e) => {
                e.target.src = "https://placehold.co/300x450";
              }}
            />

            <h3>{peli.Title}</h3>
            <p>{peli.Year}</p>

            {onFavorito && (
              <button
                onClick={() => handleFavoritoClick(peli)}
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
              <button onClick={() => onDelete(peli.imdbID)}>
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
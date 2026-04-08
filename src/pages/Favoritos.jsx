import { useEffect, useState } from "react";
import PeliculasLista from "../components/PeliculasLista";
import { obtenerFavoritos, eliminarFavorito } from "../utils/localStorage";
import { useNavigate } from "react-router-dom";

function Favoritos() {
  const [peliculas, setPeliculas] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const favs = obtenerFavoritos();
    setPeliculas(favs || []);
  }, []);

  const handleDelete = (id) => {
    eliminarFavorito(id);
    const nuevos = obtenerFavoritos();
    setPeliculas(nuevos);
  };

  return (
    <div>
      <h2>Favoritos</h2>
      <PeliculasLista
        peliculas={peliculas}
        onSelect={(id) => navigate(`/detalle/${id}`)}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default Favoritos;
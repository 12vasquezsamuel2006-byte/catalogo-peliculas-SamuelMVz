import { useState } from "react";
import Buscador from "../components/Buscador";
import PeliculasLista from "../components/PeliculasLista";
import { buscarPeliculas } from "../services/api";
import { useNavigate } from "react-router-dom";
import { toggleFavorito } from "../utils/localStorage";

function Buscar() {
  const [peliculas, setPeliculas] = useState([]);
  const [buscado, setBuscado] = useState(false);
  const navigate = useNavigate();

  const handleBuscar = async (texto) => {
    const res = await buscarPeliculas(texto);
    setPeliculas(res || []);
    setBuscado(true);
  };

 
  const handleFavorito = (peli) => {
    toggleFavorito(peli);
  };

  return (
    <div>
      <h2>Buscar</h2>

      <Buscador onBuscar={handleBuscar} />

      {!buscado && (
        <p style={{ textAlign: "center" }}>Busca una película...</p>
      )}

      {buscado && peliculas.length === 0 && (
        <p style={{ textAlign: "center" }}>No se encontraron resultados</p>
      )}

      <PeliculasLista
        peliculas={peliculas}
        onSelect={(id) => navigate(`/detalle/${id}`)}
        onFavorito={handleFavorito}
      />
    </div>
  );
}

export default Buscar;
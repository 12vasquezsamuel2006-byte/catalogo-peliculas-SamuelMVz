import { useEffect, useState } from "react";
import { buscarPeliculas } from "../services/api";
import PeliculasLista from "../components/PeliculasLista";
import { useNavigate } from "react-router-dom";
import { toggleFavorito } from "../utils/localStorage";

function Home() {
  const navigate = useNavigate();

  const [accion, setAccion] = useState([]);
  const [comedia, setComedia] = useState([]);
  const [series, setSeries] = useState([]);
  const [terror, setTerror] = useState([]);
  const [animacion, setAnimacion] = useState([]);

  
  const handleFavorito = (peli) => {
    try {
      toggleFavorito(peli);
    } catch (error) {
      console.error("Error favoritos:", error);
    }
  };

  
  useEffect(() => {
    const cargar = async () => {
      try {
        
        const resAccion1 = await buscarPeliculas("batman");
        const resAccion2 = await buscarPeliculas("avengers");

        const resComedia1 = await buscarPeliculas("adam sandler");
        const resComedia2 = await buscarPeliculas("jim carrey");

        const resSeries1 = await buscarPeliculas("breaking bad");
        const resSeries2 = await buscarPeliculas("stranger things");

        const resTerror1 = await buscarPeliculas("conjuring");
        const resTerror2 = await buscarPeliculas("insidious");

        const resAnim1 = await buscarPeliculas("naruto");
        const resAnim2 = await buscarPeliculas("dragon ball");

        
        setAccion([...(resAccion1 || []), ...(resAccion2 || [])]);
        setComedia([...(resComedia1 || []), ...(resComedia2 || [])]);
        setSeries([...(resSeries1 || []), ...(resSeries2 || [])]);
        setTerror([...(resTerror1 || []), ...(resTerror2 || [])]);
        setAnimacion([...(resAnim1 || []), ...(resAnim2 || [])]);

      } catch (error) {
        console.error("Error cargando películas:", error);
      }
    };

    cargar();
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      
      <h2>🔥 Acción</h2>
      <PeliculasLista
        peliculas={accion}
        onSelect={(id) => navigate(`/detalle/${id}`)}
        onFavorito={handleFavorito}
      />

      <h2>😂 Comedia</h2>
      <PeliculasLista
        peliculas={comedia}
        onSelect={(id) => navigate(`/detalle/${id}`)}
        onFavorito={handleFavorito}
      />

      <h2>📺 Series</h2>
      <PeliculasLista
        peliculas={series}
        onSelect={(id) => navigate(`/detalle/${id}`)}
        onFavorito={handleFavorito}
      />

      <h2>😱 Terror</h2>
      <PeliculasLista
        peliculas={terror}
        onSelect={(id) => navigate(`/detalle/${id}`)}
        onFavorito={handleFavorito}
      />

      <h2>🎌 Animación</h2>
      <PeliculasLista
        peliculas={animacion}
        onSelect={(id) => navigate(`/detalle/${id}`)}
        onFavorito={handleFavorito}
      />

    </div>
  );
}

export default Home;
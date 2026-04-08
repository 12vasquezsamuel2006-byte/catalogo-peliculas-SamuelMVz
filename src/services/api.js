const API_KEY = "f016b64";

export const buscarPeliculas = async (query) => {
  try {
    const res = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`
    );

    const data = await res.json();

    if (data.Response === "False") {
      return [];
    }

    const peliculas = data.Search || [];

    
    const filtradas = peliculas.filter(
      (peli) => peli.Poster && peli.Poster !== "N/A"
    );

    return filtradas;

  } catch (error) {
    console.error("Error API:", error);
    return [];
  }
};

export const obtenerDetalles = async (id) => {
  try {
    const res = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`
    );
    return await res.json();
  } catch (error) {
    console.error("Error detalles:", error);
    return null;
  }
};

export const toggleFavorito = (peli) => {
  const favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

  const existe = favoritos.some(f => f.imdbID === peli.imdbID);

  let nuevos;

  if (existe) {
    nuevos = favoritos.filter(f => f.imdbID !== peli.imdbID);
  } else {
    nuevos = [...favoritos, peli];
  }

  localStorage.setItem("favoritos", JSON.stringify(nuevos));
};


export const obtenerFavoritos = () => {
  try {
    const data = JSON.parse(localStorage.getItem("favoritos"));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};


export const eliminarFavorito = (id) => {
  const favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

  const nuevos = favoritos.filter(f => f.imdbID !== id);

  localStorage.setItem("favoritos", JSON.stringify(nuevos));
};
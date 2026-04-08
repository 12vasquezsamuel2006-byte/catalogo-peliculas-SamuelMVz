import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";

import Home from "./pages/Home.jsx";
import Buscar from "./pages/Buscar.jsx";
import Favoritos from "./pages/Favoritos.jsx";

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
       <h2>🎬 Catálogo de Películas - Samuel</h2>
       <p style={{ textAlign: "center" }}>
  Proyecto desarrollado por Samuel Moreno
      </p>

        <div>
          <Link to="/">Inicio</Link>
          <Link to="/buscar">Buscar</Link>
          <Link to="/favoritos">Favoritos</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/buscar" element={<Buscar />} />
        <Route path="/favoritos" element={<Favoritos />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
import { Link } from "react-router-dom";
import "../Style/About.css";

export default function About() {
  return (
    <div className="about-container">
      <h2>Sobre GameZone</h2>
      <p>
        GameZone es una aplicación demo hecha con React Router para navegar entre
        páginas dinámicas de videojuegos.
      </p>
      <Link to="/">Volver al inicio</Link>
    </div>
  );
}
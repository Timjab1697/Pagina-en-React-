import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{ padding: "2rem" }}>
      <h1>🎮 GameZone</h1>
      <p>Bienvenido a GameZone, tu portal de videojuegos.</p>
      <nav>
        <Link to="/games">Ver juegos</Link> |{" "}
        <Link to="/about">Sobre nosotros</Link>
      </nav>
    </div>
  );
}

import { Outlet, Link } from "react-router-dom";

export default function GamesLayout() {
  return (
    <div style={{ padding: "2rem" }}>
      <h2>🕹️ Sección de Juegos</h2>
      <nav>
        <Link to="/games">Lista de juegos</Link> |{" "}
        <Link to="/">Home</Link>
      </nav>
      <hr />
      <Outlet />
    </div>
  );
}

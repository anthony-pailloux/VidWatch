import "../../assets/styles/Sidebar.css";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar" aria-label="Navigation compte et contenus">
      {/* <header className="sidebar-header">
        <h2 className="sidebar-title">SIDEBAR</h2>
      </header> */}
      <nav className="sidebar-nav" aria-label="Raccourcis">
        <Link className="sidebar-nav-item" to="/">
          S&apos;inscrire
        </Link>
        <Link className="sidebar-nav-item" to="/">
          Se connecter
        </Link>
        <Link className="sidebar-nav-item" to="/">
          Profils
        </Link>
        <Link className="sidebar-nav-item" to="/">
          Gestion des vidéos
        </Link>
        <Link className="sidebar-nav-item" to="/">
          Historique
        </Link>
        <Link className="sidebar-nav-item" to="/">
          Playlist
        </Link>
      </nav>
    </aside>
  );
}

export default Sidebar;

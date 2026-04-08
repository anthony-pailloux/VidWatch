import { Link } from "react-router-dom";
import logoDark from "../../assets/images/logos/logo-dark.svg";

function Header({ filters, setFilters }) {
  return (
    <header className="header">
      <Link to="/">
        <img src={logoDark} alt="VidWatch" />
      </Link>

      <div className="header-search">
        <input
          type="text"
          className="header-search-title"
          placeholder="Rechercher par titre…"
          value={filters.title}
          onChange={(event) =>
            setFilters((previousFilters) => ({
              ...previousFilters,
              title: event.target.value,
            }))
          }
        />
      </div>

      <nav className="nav-btn">
        <Link to="/upload" className="btn-add">
          Ajouter une vidéo
        </Link>
      </nav>
    </header>
  );
}

export default Header;

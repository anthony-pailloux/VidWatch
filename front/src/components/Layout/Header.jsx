import { Link } from "react-router-dom";
import logoDark from "../../assets/images/logos/logo-dark.svg";
import iconPlusRed from "../../assets/images/icons/icon-plus-red.svg";

function Header({ filters, setFilters }) {
  return (
    <header className="layout-header">
      <Link to="/">
        <img src={logoDark} alt="VidWatch" className="layout-header-logo" />
      </Link>

      <div className="layout-header-search">
        <input
          type="text"
          className="layout-header-search-input"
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

      <nav className="layout-header-nav">
        <Link to="/upload" className="layout-header-upload-link">
          <img
            src={iconPlusRed}
            alt=""
            className="layout-header-upload-icon"
            aria-hidden
          />
          Ajouter une vidéo
        </Link>
      </nav>
    </header>
  );
}

export default Header;

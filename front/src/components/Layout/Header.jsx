import { Link } from "react-router-dom";
import logoDark from "../../assets/images/logos/logo-dark.svg"

function Header({ filters, setFilters }) {
  return (
    <header className="header">
      {/* Logo */}
      <Link to="/">
        <img src={logoDark} alt="VidWatch" />
      </Link>

      {/* Recherche */}
      <div className="header-search">
        <input
          type="text"
          placeholder="Titre"
          value={filters.title}
          onChange={(event) =>
            setFilters((previousFilters) => ({ ...previousFilters, title: event.target.value }))
          }
        />

        <select
          value={filters.theme}
          onChange={(event) =>
            setFilters((previousFilters) => ({ ...previousFilters, theme: event.target.value }))
          }
        >
          <option value="">Thèmes</option>
          <option value="fantasy">Fantasy</option>
          <option value="nature">Nature</option>
          <option value="action">Action</option>
          <option value="comedy">Comedy</option>
          <option value="documentary">Documentary</option>
        </select>

        <select
          value={filters.note}
          onChange={(event) =>
            setFilters((previousFilters) => ({ ...previousFilters, note: event.target.value }))
          }
        >
          <option value="">Note</option>
          <option value="1">⭐ 1+</option>
          <option value="2">⭐ 2+</option>
          <option value="3">⭐ 3+</option>
          <option value="4">⭐ 4+</option>
          <option value="5">⭐ 5</option>
        </select>

        <input
          type="date"
          value={filters.date}
          onChange={(event) =>
            setFilters((previousFilters) => ({ ...previousFilters, date: event.target.value }))
          }
        />

        <button
          className="reset-btn"
          onClick={() =>
            setFilters({ title: "", theme: "", note: "", date: "" })
          }
        >
          Reset
        </button>
      </div>

      {/* Navigation */}
      <nav className="nav-btn">
        <Link to="/" className="btn-1">
          Accueil{" "}
        </Link>
        <Link to="/upload" className="btn-2">
          Ajouter une vidéo{" "}
        </Link>
      </nav>
    </header>
  );
}

export default Header;

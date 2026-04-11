import { Link } from "react-router-dom";
import logoDark from "../../assets/images/logos/logo-dark.svg";
import iconPlusRed from "../../assets/images/icons/icon-plus-red.svg";

function Header() {
  return (
    <header className="layout-header">
      <Link to="/">
        <img src={logoDark} alt="MovShot" className="layout-header-logo" />
      </Link>

      <div className="layout-header-search">
        <input
          type="text"
          className="layout-header-search-input"
          placeholder="Rechercher par titre…"
          readOnly
          disabled
          value=""
          aria-disabled="true"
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

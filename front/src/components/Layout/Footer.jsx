import logoDark from "../../assets/images/logos/logo-dark.svg";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="layout-footer">
      <Link to="/">
        <img src={logoDark} alt="VidWatch" className="layout-footer-logo" />
      </Link>
      <p>&copy; 2025 - by AnthonyDev</p>
    </footer>
  );
}

export default Footer;

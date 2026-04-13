import { Link } from "react-router-dom";
import "../../assets/styles/Card.css";

function VideoCard({ id, title, url }) {
  return (
    <Link className="video-card-link" to={`/${id}`}>
      <article className="video-card">
        <video controls className="video-card-player" src={url} />
        <h3>{title}</h3>
        <p className="video-card-theme">Themes</p>
        <p className="video-card-description">Descrption</p>
      </article>
    </Link>
  );
}

export default VideoCard;

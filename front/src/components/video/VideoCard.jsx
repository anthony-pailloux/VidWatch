import { Link } from "react-router-dom";
import "../../assets/styles/Card.css";

function VideoCard() {
  return (
    <Link className="video-card-link">
      <article className="video-card">
        <video controls className="video-card-player" />
        <p className="video-card-theme">Themes</p>
        <p className="video-card-description">Descrption</p>
      </article>
    </Link>
  );
}

export default VideoCard;

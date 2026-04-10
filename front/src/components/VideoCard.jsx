import { Link } from "react-router-dom";
import { videoStreamUrl } from "../config/constants";
import "../assets/style/Card.css";

function VideoCard({ videoItem }) {
  return (
    <Link to={`/${videoItem.id}`} className="video-card-link">
      <article className="video-card">
        <video
          controls
          src={videoStreamUrl(videoItem.id)}
          className="video-card-player"
        />
        <p className="video-card-theme">{videoItem.theme || "-"}</p>
        <p className="video-card-description">{videoItem.description}</p>
      </article>
    </Link>
  );
}

export default VideoCard;

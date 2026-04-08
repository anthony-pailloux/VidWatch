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
        {videoItem.avg_note != null && (
          <p className="video-card-rating">
            Note : {Number(videoItem.avg_note).toFixed(1)} ⭐
          </p>
        )}
        <p className="video-card-description">{videoItem.description}</p>
      </article>
    </Link>
  );
}

export default VideoCard;

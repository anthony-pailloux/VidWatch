import { Link, useParams } from "react-router-dom";
import CommentList from "../../components/comments/CommentList";
import "../../assets/styles/Stream.css";

function VideoPage() {
  const id = useParams().id;

  return (
    <div className="home-page">
      <article className="video-sheet">
        <div className="video-sheet-toolbar">
          <Link to="/" className="video-sheet-back">
            ← Retour à l&apos;accueil
          </Link>
        </div>

        <div className="video-sheet-player-wrap">
          <video controls className="video-sheet-video" />
        </div>

        <h1 className="home-section-title">Titre de la vidéo</h1>

        <div className="video-sheet-info">
          <span className="video-sheet-info-label">Thème</span>
          <span className="video-sheet-theme">—</span>
        </div>

        <p className="video-sheet-description video-sheet-muted">
          Aucune description.
        </p>

        <CommentList videoId={id} />
      </article>
    </div>
  );
}

export default VideoPage;

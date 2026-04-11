import { Link } from "react-router-dom";
import CommentList from "../../components/comments/CommentList";
import PageWithSidebar from "../../components/layout/PageWithSidebar";
import "../../assets/styles/Stream.css";

function VideoPage() {
  return (
    <PageWithSidebar>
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

          <CommentList />
        </article>
      </div>
    </PageWithSidebar>
  );
}

export default VideoPage;

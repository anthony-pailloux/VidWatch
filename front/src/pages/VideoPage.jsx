import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getVideoById } from "../services/ApiVideos";
import { getVideoAverageRating } from "../services/CommentService";
import { videoStreamUrl } from "../config/constants";
import CommentList from "../components/comments/CommentList";
import "../assets/style/Home.css";
import "../assets/style/Stream.css";
import Sidebar from "../components/Layout/Sidebar";

function VideoPage() {
  const { id } = useParams();
  const [video, setVideo] = useState(null);
  const [error, setError] = useState("");
  const [averageRating, setAverageRating] = useState(null);
  const [ratingCount, setRatingCount] = useState(0);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;

    (async () => {
      try {
        setVideo(null);
        setError("");
        const data = await getVideoById(id);
        if (cancelled) return;
        setVideo(data.video);

        try {
          const ratingData = await getVideoAverageRating(id);
          if (cancelled) return;
          if (ratingData.success && ratingData.data) {
            setAverageRating(ratingData.data.average);
            setRatingCount(ratingData.data.count);
          }
        } catch {
          /* note optionnelle */
        }
      } catch {
        if (!cancelled) setError("Erreur serveur");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [id]);

  return (
    <section className="home-with-sidebar">
      <Sidebar />
      <div className="home-with-sidebar-main">
        <div className="home-page">
          {error && <p className="home-page-error">{error}</p>}

          {!error && !video && (
            <p className="video-sheet-loading">Chargement de la vidéo…</p>
          )}

          {!error && video && (
            <article className="video-sheet">
              <div className="video-sheet-toolbar">
                <Link to="/" className="video-sheet-back">
                  ← Retour à l&apos;accueil
                </Link>
              </div>

              <div className="video-sheet-player-wrap">
                <video
                  controls
                  className="video-sheet-video"
                  src={videoStreamUrl(video.id)}
                />
              </div>

              <h1 className="home-section-title">{video.title}</h1>

              <div className="video-sheet-info">
                <span className="video-sheet-info-label">Thème</span>
                <span className="video-sheet-theme">
                  {video.theme || "—"}
                </span>
                {averageRating != null ? (
                  <span className="video-sheet-rating">
                    Note : {parseFloat(averageRating).toFixed(1)}/5 ·{" "}
                    {ratingCount}{" "}
                    {ratingCount > 1 ? "votes" : "vote"}
                  </span>
                ) : (
                  <span className="video-sheet-rating-muted">
                    Aucune note pour l’instant
                  </span>
                )}
              </div>

              {video.description ? (
                <p className="video-sheet-description">{video.description}</p>
              ) : (
                <p className="video-sheet-description video-sheet-rating-muted">
                  Aucune description.
                </p>
              )}

              <CommentList videoId={video.id} />
            </article>
          )}
        </div>
      </div>
    </section>
  );
}

export default VideoPage;

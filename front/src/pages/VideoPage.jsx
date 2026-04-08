import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getVideoById } from "../services/ApiVideos";
import { getVideoAverageRating } from "../services/CommentService";
import { videoStreamUrl } from "../config/constants";
import CommentList from "../components/comments/CommentList";
import "../assets/style/Stream.css";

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
        }
      } catch {
        if (!cancelled) setError("Erreur serveur");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (error) return <p>{error}</p>;
  if (!video) return <p>Chargement...</p>;

  return (
    <div className="stream-page">
      <h2 className="stream-title">{video.title}</h2>
      <video controls className="stream-video" src={videoStreamUrl(video.id)} />
      <p className="stream-theme">{video.theme || "—"}</p>

      <div className="stream-meta">
        <p className="stream-description">{video.description}</p>
        {averageRating != null ? (
          <p className="stream-rating">
            Note : {parseFloat(averageRating).toFixed(1)}/5 ({ratingCount} {ratingCount > 1 ? "votes" : "vote"})
          </p>
        ) : (
          <p className="stream-rating">Aucune note</p>
        )}
      </div>

      <CommentList videoId={video.id} />
    </div>
  );
}

export default VideoPage;


import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { getVideosList } from "../services/ApiVideos";
import VideoCard from "../components/VideoCard";
import "../assets/style/Home.css";

function HomePage() {
  const { filters } = useOutletContext();
  const [videos, setVideos] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        setError("");
        const data = await getVideosList(filters);
        if (!cancelled) {
          setVideos(Array.isArray(data.videos) ? data.videos : []);
        }
      } catch {
        if (!cancelled) setError("Erreur serveur");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [filters]);

  return (
    <div className="home-page">
      {error && <p className="form-error">{error}</p>}
      <div className="listCards">
        {videos.map((videoItem) => (
          <VideoCard key={videoItem.id} videoItem={videoItem} />
        ))}
      </div>
    </div>
  );
}

export default HomePage;

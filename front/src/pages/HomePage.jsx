import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { getVideosList } from "../services/ApiVideos";
import VideoCard from "../components/VideoCard";
import "../assets/style/Home.css";

function HomePage() {
  const { filters } = useOutletContext();
  const [topRatedVideos, setTopRatedVideos] = useState([]);
  const [recentVideos, setRecentVideos] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        setError("");
        const base = { ...filters };
        const [ratedData, recentData] = await Promise.all([
          getVideosList({ ...base, sort: "rating" }),
          getVideosList({ ...base, sort: "recent" }),
        ]);
        if (!cancelled) {
          setTopRatedVideos(
            Array.isArray(ratedData.videos) ? ratedData.videos : [],
          );
          setRecentVideos(
            Array.isArray(recentData.videos) ? recentData.videos : [],
          );
        }
      } catch {
        if (!cancelled) {
          setError("Erreur serveur");
          setTopRatedVideos([]);
          setRecentVideos([]);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [filters]);

  return (
    <>
      <h2 className="title-container">Les mieux notées</h2>
      <div className="home-page">
        {error && <p className="form-error">{error}</p>}
        <div className="list-cards">
          {topRatedVideos.slice(0, 6).map((videoItem) => (
            <VideoCard key={videoItem.id} videoItem={videoItem} />
          ))}
        </div>
      </div>

      <h2 className="title-container2">Les plus récentes</h2>
      <div className="home-page">
        {error && <p className="form-error">{error}</p>}
        <div className="list-cards">
          {recentVideos.slice(0, 6).map((videoItem) => (
            <VideoCard key={videoItem.id} videoItem={videoItem} />
          ))}
        </div>
      </div>
    </>
  );
}

export default HomePage;

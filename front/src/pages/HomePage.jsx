import { useEffect, useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { getVideosList } from "../services/ApiVideos";
import VideoCard from "../components/VideoCard";
import TagFilter from "../components/TagFilter";
import "../assets/style/Home.css";
import Sidebar from "../components/Layout/Sidebar";

function filterByTheme(videos, selectedTheme) {
  if (!selectedTheme) return videos;
  return videos.filter((video) => video.theme === selectedTheme);
}

function getHomeCardLimit() {
  if (typeof window === "undefined") return 6;
  return window.matchMedia("(min-width: 1650px)").matches ? 6 : 4;
}

function HomePage() {
  const { filters, setFilters } = useOutletContext();
  const [topRatedVideos, setTopRatedVideos] = useState([]);
  const [recentVideos, setRecentVideos] = useState([]);
  const [error, setError] = useState("");
  const [cardLimit, setCardLimit] = useState(getHomeCardLimit);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        setError("");
        const [ratedData, recentData] = await Promise.all([
          getVideosList({ title: filters.title, sort: "rating" }),
          getVideosList({ title: filters.title, sort: "recent" }),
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
  }, [filters.title]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1650px)");
    const syncLimit = () => setCardLimit(mq.matches ? 6 : 4);
    syncLimit();
    mq.addEventListener("change", syncLimit);
    return () => mq.removeEventListener("change", syncLimit);
  }, []);

  const displayedTopRatedVideos = useMemo(
    () =>
      filterByTheme(topRatedVideos, filters.theme).slice(0, cardLimit),
    [topRatedVideos, filters.theme, cardLimit],
  );

  const displayedRecentVideos = useMemo(
    () =>
      filterByTheme(recentVideos, filters.theme).slice(0, cardLimit),
    [recentVideos, filters.theme, cardLimit],
  );

  const handleThemeChange = (theme) => {
    setFilters((previousFilters) => ({
      ...previousFilters,
      theme,
    }));
  };

  return (
    <>
      <section className="home-with-sidebar">
        <Sidebar />
        <div className="home-with-sidebar-main">
          <TagFilter
            selectedTheme={filters.theme}
            onThemeChange={handleThemeChange}
          />

          <h2 className="home-section-title">Vidéeos les plus liker</h2>
          <div className="home-page">
            {error && <p className="home-page-error">{error}</p>}
            <div className="list-cards">
              {displayedTopRatedVideos.map((videoItem) => (
                <VideoCard key={videoItem.id} videoItem={videoItem} />
              ))}
            </div>
          </div>
          <h2 className="home-section-title home-section-title-secondary">
            Vidéos les plus récentes
          </h2>
          <div className="home-page">
            {error && <p className="home-page-error">{error}</p>}
            <div className="list-cards">
              {displayedRecentVideos.map((videoItem) => (
                <VideoCard key={videoItem.id} videoItem={videoItem} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;

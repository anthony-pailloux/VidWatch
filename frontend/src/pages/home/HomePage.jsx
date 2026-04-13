import { useEffect, useState } from "react";
import TagFilter from "../../components/video/TagFilter";
import VideoCard from "../../components/video/VideoCard";

function HomePage() {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("http://localhost:4000/api/videos");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setVideos(await res.json());
      } catch (err) {
        console.error(err);
      }
    }
    load();
  }, []);

  return (
    <>
      <TagFilter />
      <div className="home-section">
        <h2 className="home-section-title">Vidéos les plus likées</h2>
        <div className="home-page">
          <div className="list-cards">
            {videos.map((v) => (
              <VideoCard
                key={v.id}
                id={v.id}
                title={v.title}
                url={`http://localhost:4000/api/videos/${v.id}/file`}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="home-section">
        <h2 className="home-section-title home-section-title-secondary">
          Vidéos les plus récentes
        </h2>
        <div className="home-page">
          <div className="list-cards" />
        </div>
      </div>
    </>
  );
}

export default HomePage;

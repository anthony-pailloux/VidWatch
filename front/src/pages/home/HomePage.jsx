import TagFilter from "../../components/video/TagFilter";

function HomePage() {
  return (
    <>
      <TagFilter />

      <div className="home-section">
        <h2 className="home-section-title">Vidéos les plus likées</h2>
        <div className="home-page">
          <div className="list-cards" />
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

import "../assets/style/TagFilter.css";

const THEMES = ["Action", "Comédie", "Documentaire", "Fantasy", "Nature"];

function TagFilter({ selectedTheme, onThemeChange }) {
  return (
    <section className="tag-filter" aria-label="Filtrer par thème">
      <div className="tag-filter-inner">
        <button
          type="button"
          className={`tag-filter-btn ${selectedTheme === "" ? "tag-filter-btn-active" : ""}`}
          onClick={() => onThemeChange("")}
        >
          Tous
        </button>

        {THEMES.map((theme) => (
          <button
            key={theme}
            type="button"
            className={`tag-filter-btn ${selectedTheme === theme ? "tag-filter-btn-active" : ""}`}
            onClick={() => onThemeChange(theme)}
          >
            {theme}
          </button>
        ))}
      </div>
    </section>
  );
}

export default TagFilter;

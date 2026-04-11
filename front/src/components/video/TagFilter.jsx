import "../../assets/styles/TagFilter.css";

const THEMES = ["Action", "Comédie", "Documentaire", "Fantasy", "Nature"];

function TagFilter() {
  return (
    <section className="tag-filter" aria-label="Filtrer par thème">
      <div className="tag-filter-inner">
        <button
          type="button"
          className="tag-filter-btn tag-filter-btn-active"
        >
          Tous
        </button>

        {THEMES.map((theme) => (
          <button key={theme} type="button" className="tag-filter-btn">
            {theme}
          </button>
        ))}
      </div>
    </section>
  );
}

export default TagFilter;

import "../../assets/styles/TagFilter.css";

function TagFilter() {
  return (
    <section className="tag-filter" aria-label="Filtrer par thème">
      <div className="tag-filter-inner">
        <button
          type="button"
          className="tag-filter-btn tag-filter-btn-active"
          disabled
          aria-disabled="true"
        >
          Tous
        </button>
      </div>
    </section>
  );
}

export default TagFilter;

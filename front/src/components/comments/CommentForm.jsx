import "../../assets/styles/CommentForm.css";

function CommentForm() {
  function handleSubmit(e) {
    e.preventDefault();
  }

  return (
    <div className="comment-form-wrap">
      <h2 className="comment-form-title">Ajouter un commentaire</h2>
      <form onSubmit={handleSubmit} className="comment-form">
        <textarea
          placeholder="Commentaire..."
          className="comment-textarea"
        />
        <button type="submit" className="comment-submit">
          Publier
        </button>
      </form>
    </div>
  );
}

export default CommentForm;

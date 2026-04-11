import CommentForm from "./CommentForm";

function CommentList() {
  return (
    <div className="comments-section">
      <h2 className="comments-title">Commentaires (0)</h2>

      <CommentForm />

      <p className="comments-empty">Aucun commentaire.</p>
    </div>
  );
}

export default CommentList;

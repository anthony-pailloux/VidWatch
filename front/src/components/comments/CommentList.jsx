import { useState, useEffect } from "react";
import CommentForm from "./CommentForm";
import CommentItem from "./CommentItem";
import { getCommentsByVideo } from "../../services/CommentService";

function CommentList({ videoId }) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!videoId) return;
    let cancelled = false;

    (async () => {
      try {
        setLoading(true);
        const result = await getCommentsByVideo(videoId);
        if (cancelled) return;
        if (result.success) {
          setComments(result.data);
          setError(null);
        } else {
          setError(result.message || "Erreur chargement");
        }
      } catch {
        if (!cancelled) setError("Erreur chargement");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [videoId]);

  function handleCommentAdded(newComment) {
    setComments((prev) => [newComment, ...prev]);
  }

  function handleCommentUpdated(updatedComment) {
    setComments((previousComments) =>
      previousComments.map((commentItem) =>
        commentItem.id === updatedComment.id ? updatedComment : commentItem
      )
    );
  }

  function handleCommentDeleted(commentId) {
    setComments((previousComments) =>
      previousComments.filter((commentItem) => commentItem.id !== commentId)
    );
  }

  if (loading) {
    return (
      <div className="comments-loading">Chargement des commentaires…</div>
    );
  }
  if (error) return <div className="comments-error">{error}</div>;

  return (
    <div className="comments-section">
      <h2 className="comments-title">Commentaires ({comments.length})</h2>

      <CommentForm videoId={videoId} onCommentAdded={handleCommentAdded} />

      {comments.length === 0 ? (
        <p className="comments-empty">Aucun commentaire.</p>
      ) : (
        <div>
          {comments.map((comment) => (
            <CommentItem
              key={comment.id}
              comment={comment}
              onCommentUpdated={handleCommentUpdated}
              onCommentDeleted={handleCommentDeleted}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default CommentList;

import { useState } from "react";
import { addComment } from "../../services/CommentService.js";
import { COMMENT_MAX_LENGTH } from "../../config/constants.js";
import "../../assets/style/CommentForm.css";

function CommentForm({ videoId, onCommentAdded }) {
  const [content, setContent] = useState("");
  const [rating, setRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!content.trim()) {
      alert("Saisis un commentaire");
      return;
    }
    if (content.length > COMMENT_MAX_LENGTH) {
      alert(`Max ${COMMENT_MAX_LENGTH} caractères`);
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await addComment(videoId, content, rating);
      if (result.success) {
        setContent("");
        setRating(0);
        if (onCommentAdded) onCommentAdded(result.data);
      } else {
        alert(result.message || "Erreur envoi");
      }
    } catch {
      alert("Erreur envoi");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="comment-form-wrap section-form-comments">
      <h2 className="comment-form-title">Ajouter un commentaire</h2>
      <form onSubmit={handleSubmit} className="comment-form">
        <textarea
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="Commentaire..."
          required
          className="comment-textarea"
        />
        <div className="comment-rating-row">
          <span className="comment-rating-label">Note :</span>
          <div className="comment-stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                className={
                  star <= rating
                    ? "comment-star comment-star--on"
                    : "comment-star comment-star--off"
                }
                onClick={() => setRating(star)}
                aria-label={`${star} sur 5`}
              >
                ★
              </button>
            ))}
          </div>
          {rating > 0 && (
            <span className="comment-rating-value">{rating}/5</span>
          )}
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="comment-submit"
        >
          {isSubmitting ? "Envoi..." : "Publier"}
        </button>
      </form>
    </div>
  );
}

export default CommentForm;

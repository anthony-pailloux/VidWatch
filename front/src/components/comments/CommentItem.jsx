import { useState } from "react";
import { updateComment, deleteComment } from "../../services/CommentService";

function CommentItem({ comment, onCommentUpdated, onCommentDeleted }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(comment.comment);

  async function handleUpdate() {
    if (!editContent.trim()) return;
    try {
      const result = await updateComment(comment.id, editContent);
      if (result.success) {
        setIsEditing(false);
        if (onCommentUpdated) onCommentUpdated(result.data);
      } else {
        alert(result.message || "Erreur modification");
      }
    } catch {
      alert("Erreur modification");
    }
  }

  async function handleDelete() {
    if (!window.confirm("Supprimer ce commentaire ?")) return;
    try {
      const result = await deleteComment(comment.id);
      if (result.success) {
        if (onCommentDeleted) onCommentDeleted(comment.id);
      } else {
        alert(result.message || "Erreur suppression");
      }
    } catch {
      alert("Erreur suppression");
    }
  }

  return (
    <div className="comment-item">
      {isEditing ? (
        <div>
          <textarea
            value={editContent}
            onChange={(event) => setEditContent(event.target.value)}
            className="comment-edit-textarea"
          />
          <button onClick={handleUpdate} className="comment-action-button comment-action-button--spaced">
            Enregistrer
          </button>
          <button onClick={() => setIsEditing(false)} className="comment-action-button">Annuler</button>
        </div>
      ) : (
        <>
          <div className="comment-content">
            {comment.comment}
          </div>
          <div className="comment-actions-row">
            <button onClick={() => setIsEditing(true)} className="comment-action-button">Modifier</button>
            <button onClick={handleDelete} className="comment-action-button">Supprimer</button>
          </div>
        </>
      )}
    </div>
  );
}

export default CommentItem;

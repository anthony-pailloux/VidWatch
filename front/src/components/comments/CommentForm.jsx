import "../../assets/styles/CommentForm.css";

function CommentForm(props) {
  const videoId = props.videoId;

  return (
    <div className="comment-form-wrap">
      <h2 className="comment-form-title">Ajouter un commentaire</h2>
      <div className="comment-form">
        {videoId != null && videoId !== "" ? (
          <input type="hidden" name="video_id" value={videoId} readOnly />
        ) : null}

        <textarea
          name="comment"
          placeholder="Commentaire..."
          className="comment-textarea"
          maxLength={500}
          readOnly
          disabled
          aria-disabled="true"
        />

        <button type="button" className="comment-submit" disabled aria-disabled="true">
          Publier
        </button>
      </div>
    </div>
  );
}

export default CommentForm;

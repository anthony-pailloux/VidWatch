import CommentForm from "./CommentForm";

function CommentList(props) {
  const videoId = props.videoId;

  return (
    <section
      className="comments-section"
      aria-label={
        videoId != null && videoId !== ""
          ? "Commentaires pour la vidéo " + String(videoId)
          : "Commentaires"
      }
    >
      <h2 className="comments-title">Commentaires (0)</h2>

      <CommentForm videoId={videoId} />

      <p className="comments-empty">Aucun commentaire.</p>
    </section>
  );
}

export default CommentList;

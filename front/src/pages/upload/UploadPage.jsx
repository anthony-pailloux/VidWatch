import { Link } from "react-router-dom";
import "../../assets/styles/UploadPage.css";
import logoDark from "../../assets/images/logos/logo-dark.svg";

function UploadPage() {
  return (
    <section className="upload-page-root">
      <div className="upload-page-shell">
        <div className="upload-modal-backdrop" aria-hidden="true" />
        <div
          className="upload-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="upload-modal-heading"
        >
          <div className="upload-page-content">
            <div className="upload-modal-back">
              <Link to="/" className="upload-modal-back-link">
                ← Retour à l&apos;accueil
              </Link>
            </div>
            <div className="upload-title-row">
              <h2 className="upload-heading" id="upload-modal-heading">
                <span>Ajouter votre vidéo sur</span>
                <img
                  src={logoDark}
                  alt="MovShot"
                  className="upload-heading-logo"
                />
              </h2>
            </div>
            <p className="upload-hint">
              Formats acceptés: mp4, webm, mov, max 1gb.
            </p>

            <div className="upload-form">
              <div className="upload-field">
                <label htmlFor="video">Vidéo : *</label>
                <input
                  type="file"
                  className="upload-form-file"
                  id="video"
                  accept="video/*"
                  disabled
                  aria-disabled="true"
                />
              </div>

              <div className="upload-field">
                <label htmlFor="title">Titre : *</label>
                <input
                  type="text"
                  id="title"
                  placeholder="Titre"
                  className="upload-form-input"
                  disabled
                  aria-disabled="true"
                />
              </div>

              <div className="upload-field">
                <label htmlFor="theme_id">Thèmes : *</label>
                <select
                  id="theme_id"
                  className="upload-form-select"
                  defaultValue=""
                  disabled
                  aria-disabled="true"
                >
                  <option value="">Choisir un thème : *</option>
                </select>
              </div>

              <div className="upload-field">
                <label htmlFor="description">Description : *</label>
                <textarea
                  id="description"
                  placeholder="Description"
                  className="upload-form-textarea"
                  disabled
                  aria-disabled="true"
                />
              </div>
              <div className="upload-form-actions">
                <button
                  type="button"
                  className="upload-form-submit"
                  disabled
                  aria-disabled="true"
                >
                  AJOUTER
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default UploadPage;

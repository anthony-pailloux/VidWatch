import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getThemes } from "../services/ApiThemes";
import { API_ROOT } from "../config/constants";
import "../assets/style/UploadPage.css";
import logoDark from "../assets/images/logos/logo-dark.svg";

function UploadPage() {
  const [message, setMessage] = useState("");
  const [themes, setThemes] = useState([]);

  useEffect(() => {
    getThemes()
      .then(setThemes)
      .catch(() => setThemes([]));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    const formData = new FormData(e.target);

    try {
      const response = await fetch(`${API_ROOT}/api/video`, {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (response.ok) {
        setMessage("Vidéo uploadée avec succès");
        e.target.reset();
      } else {
        setMessage(data.error || "Erreur upload");
      }
    } catch {
      setMessage("Erreur serveur");
    }
  }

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
                    alt="VidWatch"
                    className="upload-heading-logo"
                  />
                </h2>
              </div>
              <p className="upload-hint">
                Formats acceptés: mp4, webm, mov, max 1gb.
              </p>

              <form onSubmit={handleSubmit} className="upload-form">
                <div className="upload-field">
                  <label htmlFor="video">Vidéo : *</label>
                  <input
                    type="file"
                    name="video"
                    accept="video/*"
                    required
                    className="upload-form-file"
                    id="video"
                  />
                </div>

                <div className="upload-field">
                  <label htmlFor="title">Titre : *</label>
                  <input
                    type="text"
                    name="title"
                    id="title"
                    placeholder="Titre"
                    required
                    className="upload-form-input"
                  />
                </div>

                <div className="upload-field">
                  <label htmlFor="theme_id">Thèmes : *</label>
                  <select
                    name="theme_id"
                    id="theme_id"
                    required
                    className="upload-form-select"
                    defaultValue=""
                  >
                    <option value="">Choisir un thème : *</option>
                    {themes.map((themeItem) => (
                      <option key={themeItem.id} value={themeItem.id}>
                        {themeItem.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="upload-field">
                  <label htmlFor="description">Description : *</label>
                  <textarea
                    name="description"
                    id="description"
                    placeholder="Description"
                    className="upload-form-textarea"
                  />
                </div>
                <div className="upload-form-actions">
                  <button type="submit" className="upload-form-submit">
                    AJOUTER
                  </button>
                </div>
                {message && <p>{message}</p>}
              </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default UploadPage;

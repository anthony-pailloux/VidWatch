import { useState, useEffect } from "react";
import { getThemes } from "../services/ApiThemes";
import { API_ROOT } from "../config/constants";
import "../assets/style/UploadPage.css";

function UploadPage() {
  const [message, setMessage] = useState("");
  const [themes, setThemes] = useState([]);

  useEffect(() => {
    getThemes().then(setThemes).catch(() => setThemes([]));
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
    <div className="page">
      <div className="upload-section">
        <h2 className="upload-title-page">Ajouter votre vidéo</h2>
        <p>
          Formats : mp4, webm, mov — taille max 200 Mo (voir aussi les règles du formulaire).
        </p>

        <form onSubmit={handleSubmit} className="upload-form">
          <div className="intem-form">
            <label htmlFor="video">Vidéo</label>
            <input type="file" name="video" accept="video/*" required className="upload-file" id="video" />
          </div>

          <div className="intem-form">
            <label htmlFor="title">Titre</label>
            <input type="text" name="title" id="title" placeholder="Titre" required className="upload-input" />
          </div>

          <div className="intem-form">
            <label htmlFor="theme_id">Thème</label>
            <select name="theme_id" id="theme_id" required className="upload-select" defaultValue="">
              <option value="">Choisir un thème</option>
              {themes.map((themeItem) => (
                <option key={themeItem.id} value={themeItem.id}>{themeItem.name}</option>
              ))}
            </select>
          </div>

          <div className="intem-form">
            <label htmlFor="description">Description</label>
            <textarea name="description" id="description" placeholder="Description" className="upload-textarea" />
          </div>

          <button type="submit" className="btn-upload">Ajouter</button>
          {message && <p>{message}</p>}
        </form>
      </div>
    </div>
  );
}

export default UploadPage;

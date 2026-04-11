-- Exemples : réassigner theme_id après migrate_themes_movshot.sql
-- Décommente et adapte les lignes dont tu as besoin (id vidéo, titres, thèmes).
-- Les id 1–20 correspondent aux INSERT de migrate_themes_movshot.sql

SET NAMES utf8mb4;

-- --- Par id de vidéo (ex. vidéo 6 → thème "Films / Séries" = id 12) ---
-- UPDATE videos SET theme_id = 12 WHERE id = 6;

-- --- Par morceau de titre (adapter le motif) ---
-- UPDATE videos SET theme_id = 12 WHERE title LIKE '%John%';

-- --- Par nom de thème (évite de mémoriser l’id) ---
-- UPDATE videos v
-- INNER JOIN themes t ON t.`name` = 'Gaming'
-- SET v.theme_id = t.id
-- WHERE v.id = 7;

-- --- Plusieurs vidéos → même thème ---
-- UPDATE videos SET theme_id = 3 WHERE id IN (4, 5, 8);

-- --- Vérifier avant / après ---
-- SELECT v.id, v.title, v.theme_id, t.`name` AS theme
-- FROM videos v
-- LEFT JOIN themes t ON t.id = v.theme_id
-- ORDER BY v.id;

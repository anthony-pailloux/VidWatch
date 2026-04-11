-- Migration : remplace les anciens thèmes par la liste MovShot (alignée sur front/src/components/video/TagFilter.jsx).
-- À exécuter sur la base déjà créée (ex. youtube_mini) après sauvegarde.
--
-- Effet : toutes les vidéos perdent leur theme_id (mis à NULL) — à réassigner à la main ou via une autre requête.

SET NAMES utf8mb4;

START TRANSACTION;

UPDATE videos SET theme_id = NULL;

DELETE FROM themes;

INSERT INTO themes (id, `name`) VALUES
(1, 'Musique'),
(2, 'Gaming'),
(3, 'Sport'),
(4, 'Actualités'),
(5, 'Divertissement'),
(6, 'Éducation / Science'),
(7, 'Technologie'),
(8, 'Cuisine'),
(9, 'Voyage'),
(10, 'Mode / Beauté'),
(11, 'Humour / Comedy'),
(12, 'Films / Séries'),
(13, 'Auto / Moto'),
(14, 'Animaux'),
(15, 'DIY / Bricolage'),
(16, 'Vlogs'),
(17, 'Fitness / Santé'),
(18, 'Art / Créativité'),
(19, 'Business / Finance'),
(20, 'Podcasts');

ALTER TABLE themes AUTO_INCREMENT = 21;

COMMIT;

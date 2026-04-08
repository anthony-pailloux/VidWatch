CREATE DATABASE IF NOT EXISTS `youtube_mini`
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `youtube_mini`;
SET NAMES utf8mb4;

CREATE TABLE `themes` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_themes_name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `themes` (`name`) VALUES
  ('fantasy'),('nature'),('action'),('comedy'),('documentary');

CREATE TABLE `videos` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(255) DEFAULT NULL,
  `description` text,
  `filename` varchar(255) DEFAULT NULL,
  `original_name` varchar(255) DEFAULT NULL,
  `mime_type` varchar(100) DEFAULT NULL,
  `size` bigint unsigned DEFAULT NULL,
  `path` varchar(500) DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `theme_id` int unsigned DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_videos_theme` (`theme_id`),
  CONSTRAINT `fk_videos_theme`
    FOREIGN KEY (`theme_id`) REFERENCES `themes` (`id`)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `comments` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `comment` text NOT NULL,
  `video_id` int unsigned NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_comments_video` (`video_id`),
  CONSTRAINT `fk_comments_video`
    FOREIGN KEY (`video_id`) REFERENCES `videos` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `notations` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `notation` tinyint unsigned NOT NULL,
  `video_id` int unsigned NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_notations_video` (`video_id`),
  CONSTRAINT `fk_notations_video`
    FOREIGN KEY (`video_id`) REFERENCES `videos` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `chk_notation_range` CHECK (`notation` BETWEEN 1 AND 5)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
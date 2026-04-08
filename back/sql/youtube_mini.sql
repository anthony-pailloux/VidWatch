-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Apr 08, 2026 at 06:25 PM
-- Server version: 8.4.3
-- PHP Version: 8.3.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `youtube_mini`
--

-- --------------------------------------------------------

--
-- Table structure for table `comments`
--

CREATE TABLE `comments` (
  `id` int UNSIGNED NOT NULL,
  `comment` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `video_id` int UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `comments`
--

INSERT INTO `comments` (`id`, `comment`, `video_id`) VALUES
(1, 'Je suis trop pressé !', 6),
(2, 'hello !', 6);

-- --------------------------------------------------------

--
-- Table structure for table `notations`
--

CREATE TABLE `notations` (
  `id` int UNSIGNED NOT NULL,
  `notation` tinyint UNSIGNED NOT NULL,
  `video_id` int UNSIGNED NOT NULL
) ;

--
-- Dumping data for table `notations`
--

INSERT INTO `notations` (`id`, `notation`, `video_id`) VALUES
(1, 4, 6),
(2, 5, 6);

-- --------------------------------------------------------

--
-- Table structure for table `themes`
--

CREATE TABLE `themes` (
  `id` int UNSIGNED NOT NULL,
  `name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `themes`
--

INSERT INTO `themes` (`id`, `name`) VALUES
(3, 'Action'),
(4, 'Comedy'),
(5, 'Documentary'),
(1, 'Fantasy'),
(2, 'Nature');

-- --------------------------------------------------------

--
-- Table structure for table `videos`
--

CREATE TABLE `videos` (
  `id` int UNSIGNED NOT NULL,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `filename` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `original_name` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mime_type` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `size` bigint UNSIGNED DEFAULT NULL,
  `path` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `theme_id` int UNSIGNED DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `videos`
--

INSERT INTO `videos` (`id`, `title`, `description`, `filename`, `original_name`, `mime_type`, `size`, `path`, `created_at`, `theme_id`) VALUES
(1, 'JOHN WICK  Le Jeu Vidéo Bande Annonce (2026) Keanu Reeves', 'John Wick est le jeu vidéo le plus attendu de cette année !', '1775589784731-81485-JOHN_WICK__Le_Jeu_Vid__o_Bande_Annonce__2026__Keanu_Reeves.mp4', 'JOHN WICK  Le Jeu VidÃ©o Bande Annonce (2026) Keanu Reeves.mp4', 'video/mp4', 8162877, 'C:\\laragon\\www\\Youtube-mini\\back\\src\\uploads\\videos\\1775589784731-81485-JOHN_WICK__Le_Jeu_Vid__o_Bande_Annonce__2026__Keanu_Reeves.mp4', '2026-04-07 21:23:04', 3),
(2, 'JOHN WICK Le Jeu Vidéo Bande Annonce (2026) Keanu Reeves', 'John Wick est le jeu vidéo le plus attendu de cette année !\r\n\r\n', '1775589867089-311707-JOHN_WICK__Le_Jeu_Vid__o_Bande_Annonce__2026__Keanu_Reeves.mp4', 'JOHN WICK  Le Jeu VidÃ©o Bande Annonce (2026) Keanu Reeves.mp4', 'video/mp4', 8162877, 'C:\\laragon\\www\\Youtube-mini\\back\\src\\uploads\\videos\\1775589867089-311707-JOHN_WICK__Le_Jeu_Vid__o_Bande_Annonce__2026__Keanu_Reeves.mp4', '2026-04-07 21:24:27', 3),
(3, 'JOHN WICK Le Jeu Vidéo Bande Annonce (2026) Keanu Reeves', 'John Wick est le jeu vidéo le plus attendu de cette année !\r\n\r\n', '1775589923069-732435-JOHN_WICK__Le_Jeu_Vid__o_Bande_Annonce__2026__Keanu_Reeves.mp4', 'JOHN WICK  Le Jeu VidÃ©o Bande Annonce (2026) Keanu Reeves.mp4', 'video/mp4', 8162877, 'C:\\laragon\\www\\Youtube-mini\\back\\src\\uploads\\videos\\1775589923069-732435-JOHN_WICK__Le_Jeu_Vid__o_Bande_Annonce__2026__Keanu_Reeves.mp4', '2026-04-07 21:25:23', 3),
(4, 'JOHN WICK Le Jeu Vidéo Bande Annonce (2026) Keanu Reeves', 'John Wick est le jeu vidéo le plus attendu de cette année !\r\n\r\n', '1775589975725-31434-JOHN_WICK__Le_Jeu_Vid__o_Bande_Annonce__2026__Keanu_Reeves.mp4', 'JOHN WICK  Le Jeu VidÃ©o Bande Annonce (2026) Keanu Reeves.mp4', 'video/mp4', 8162877, 'C:\\laragon\\www\\Youtube-mini\\back\\src\\uploads\\videos\\1775589975725-31434-JOHN_WICK__Le_Jeu_Vid__o_Bande_Annonce__2026__Keanu_Reeves.mp4', '2026-04-07 21:26:15', 3),
(5, 'JOHN WICK Le Jeu Vidéo Bande Annonce (2026) Keanu Reeves', 'John Wick est le jeu vidéo le plus attendu de cette année !\r\n\r\n', '1775590000197-198198-JOHN_WICK__Le_Jeu_Vid__o_Bande_Annonce__2026__Keanu_Reeves.mp4', 'JOHN WICK  Le Jeu VidÃ©o Bande Annonce (2026) Keanu Reeves.mp4', 'video/mp4', 8162877, 'C:\\laragon\\www\\Youtube-mini\\back\\src\\uploads\\videos\\1775590000197-198198-JOHN_WICK__Le_Jeu_Vid__o_Bande_Annonce__2026__Keanu_Reeves.mp4', '2026-04-07 21:26:40', 3),
(6, 'JOHN WICK Le Jeu Vidéo Bande Annonce (2026) Keanu Reeves', 'JOHN WICK Le Jeu Vidéo Bande Annonce (2026) Keanu Reeves\r\n', '1775590076847-18912-JOHN_WICK__Le_Jeu_Vid__o_Bande_Annonce__2026__Keanu_Reeves.mp4', 'JOHN WICK  Le Jeu VidÃ©o Bande Annonce (2026) Keanu Reeves.mp4', 'video/mp4', 8162877, 'C:\\laragon\\www\\Youtube-mini\\back\\src\\uploads\\videos\\1775590076847-18912-JOHN_WICK__Le_Jeu_Vid__o_Bande_Annonce__2026__Keanu_Reeves.mp4', '2026-04-07 21:27:56', 3),
(7, 'Test 1', 'test', '1775666803766-776806-JOHN_WICK__Le_Jeu_Vid__o_Bande_Annonce__2026__Keanu_Reeves.mp4', 'JOHN WICK  Le Jeu VidÃ©o Bande Annonce (2026) Keanu Reeves.mp4', 'video/mp4', 8162877, 'C:\\laragon\\www\\VidWatch\\back\\src\\uploads\\videos\\1775666803766-776806-JOHN_WICK__Le_Jeu_Vid__o_Bande_Annonce__2026__Keanu_Reeves.mp4', '2026-04-08 18:46:43', 3),
(8, 'test2', 'test', '1775666825103-214791-JOHN_WICK__Le_Jeu_Vid__o_Bande_Annonce__2026__Keanu_Reeves.mp4', 'JOHN WICK  Le Jeu VidÃ©o Bande Annonce (2026) Keanu Reeves.mp4', 'video/mp4', 8162877, 'C:\\laragon\\www\\VidWatch\\back\\src\\uploads\\videos\\1775666825103-214791-JOHN_WICK__Le_Jeu_Vid__o_Bande_Annonce__2026__Keanu_Reeves.mp4', '2026-04-08 18:47:05', 3),
(9, 'test3', 'test', '1775666851099-633472-JOHN_WICK__Le_Jeu_Vid__o_Bande_Annonce__2026__Keanu_Reeves.mp4', 'JOHN WICK  Le Jeu VidÃ©o Bande Annonce (2026) Keanu Reeves.mp4', 'video/mp4', 8162877, 'C:\\laragon\\www\\VidWatch\\back\\src\\uploads\\videos\\1775666851099-633472-JOHN_WICK__Le_Jeu_Vid__o_Bande_Annonce__2026__Keanu_Reeves.mp4', '2026-04-08 18:47:31', 3),
(10, 'test4', 'test', '1775666965865-857300-JOHN_WICK__Le_Jeu_Vid__o_Bande_Annonce__2026__Keanu_Reeves.mp4', 'JOHN WICK  Le Jeu VidÃ©o Bande Annonce (2026) Keanu Reeves.mp4', 'video/mp4', 8162877, 'C:\\laragon\\www\\VidWatch\\back\\src\\uploads\\videos\\1775666965865-857300-JOHN_WICK__Le_Jeu_Vid__o_Bande_Annonce__2026__Keanu_Reeves.mp4', '2026-04-08 18:49:25', 3),
(11, 'test5', 'test', '1775666985297-626966-JOHN_WICK__Le_Jeu_Vid__o_Bande_Annonce__2026__Keanu_Reeves.mp4', 'JOHN WICK  Le Jeu VidÃ©o Bande Annonce (2026) Keanu Reeves.mp4', 'video/mp4', 8162877, 'C:\\laragon\\www\\VidWatch\\back\\src\\uploads\\videos\\1775666985297-626966-JOHN_WICK__Le_Jeu_Vid__o_Bande_Annonce__2026__Keanu_Reeves.mp4', '2026-04-08 18:49:45', 3),
(12, 'Test6', 'test', '1775667007214-10936-JOHN_WICK__Le_Jeu_Vid__o_Bande_Annonce__2026__Keanu_Reeves.mp4', 'JOHN WICK  Le Jeu VidÃ©o Bande Annonce (2026) Keanu Reeves.mp4', 'video/mp4', 8162877, 'C:\\laragon\\www\\VidWatch\\back\\src\\uploads\\videos\\1775667007214-10936-JOHN_WICK__Le_Jeu_Vid__o_Bande_Annonce__2026__Keanu_Reeves.mp4', '2026-04-08 18:50:07', 3);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `comments`
--
ALTER TABLE `comments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_comments_video` (`video_id`);

--
-- Indexes for table `notations`
--
ALTER TABLE `notations`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_notations_video` (`video_id`);

--
-- Indexes for table `themes`
--
ALTER TABLE `themes`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_themes_name` (`name`);

--
-- Indexes for table `videos`
--
ALTER TABLE `videos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_videos_theme` (`theme_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `comments`
--
ALTER TABLE `comments`
  MODIFY `id` int UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `notations`
--
ALTER TABLE `notations`
  MODIFY `id` int UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `themes`
--
ALTER TABLE `themes`
  MODIFY `id` int UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `videos`
--
ALTER TABLE `videos`
  MODIFY `id` int UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `comments`
--
ALTER TABLE `comments`
  ADD CONSTRAINT `fk_comments_video` FOREIGN KEY (`video_id`) REFERENCES `videos` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `notations`
--
ALTER TABLE `notations`
  ADD CONSTRAINT `fk_notations_video` FOREIGN KEY (`video_id`) REFERENCES `videos` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `videos`
--
ALTER TABLE `videos`
  ADD CONSTRAINT `fk_videos_theme` FOREIGN KEY (`theme_id`) REFERENCES `themes` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;

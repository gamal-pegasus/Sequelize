-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Aug 31, 2025 at 01:01 PM
-- Server version: 8.0.42
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `sql_sequelize`
--

-- --------------------------------------------------------

--
-- Table structure for table `comments`
--

CREATE TABLE `comments` (
  `id` int NOT NULL,
  `content` text,
  `fk_postId` int DEFAULT NULL,
  `fk_userId` int DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `comments`
--

INSERT INTO `comments` (`id`, `content`, `fk_postId`, `fk_userId`, `createdAt`, `updatedAt`) VALUES
(10, 'أول تعليق تجريبي', 2, 3, '2025-08-29 17:42:12', '2025-08-29 17:42:12'),
(11, 'تاني تعليق تجريبي', 2, 1, '2025-08-29 17:42:12', '2025-08-29 17:42:12'),
(12, 'ثالث تعليق تجريبي', 2, 12, '2025-08-29 17:42:12', '2025-08-29 17:42:12'),
(13, 'أول تعليق تجريبي', 1, 3, '2025-08-29 18:10:17', '2025-08-29 18:10:17'),
(14, 'تاني تعليق تجريبي', 2, 1, '2025-08-29 18:10:17', '2025-08-29 18:10:17'),
(15, 'ثالث تعليق تجريبي', 2, 12, '2025-08-29 18:10:17', '2025-08-29 18:10:17'),
(16, 'Updated Successfully', 1, 3, '2025-08-29 18:10:32', '2025-08-30 00:58:55'),
(17, 'تاني تعليق تجريبي', 1, 1, '2025-08-29 18:10:32', '2025-08-29 18:10:32'),
(18, 'ثالث تعليق تجريبي', 1, 12, '2025-08-29 18:10:32', '2025-08-29 18:10:32'),
(19, 'ثالث تعليق تجريبي', 3, 6, '2025-08-29 18:41:50', '2025-08-29 18:41:50'),
(20, 'ثالث تعليق تجريبي', 1, 6, '2025-08-29 18:42:22', '2025-08-29 18:42:22'),
(21, 'ثالث تعليق تجريبي', 1, 6, '2025-08-29 18:42:30', '2025-08-29 18:42:30'),
(22, 'ثالث تعليق تجريبي', 1, 1, '2025-08-31 09:17:48', '2025-08-31 09:17:48'),
(26, ' تجريبي', 1, 6, '2025-08-31 09:20:01', '2025-08-31 09:20:01');

-- --------------------------------------------------------

--
-- Table structure for table `posts`
--

CREATE TABLE `posts` (
  `id` int NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `content` text,
  `fk_userId` int DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  `deletedAt` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `posts`
--

INSERT INTO `posts` (`id`, `title`, `content`, `fk_userId`, `createdAt`, `updatedAt`, `deletedAt`) VALUES
(1, 'أول بوست عندي', 'ده البوست التجريبي الأول', 1, '2025-08-29 16:00:09', '2025-08-29 16:00:09', NULL),
(2, 'بسم-الله-الرحمن-الرحيم', 'نُّورٌ عَلَىٰ نُورٍ ۗ يَهْدِي اللَّهُ لِنُورِهِ مَن يَشَاءُ ۚ وَيَضْرِبُ اللَّهُ الْأَمْثَالَ لِلنَّاسِ ۗ وَاللَّهُ بِكُلِّ شَيْءٍ عَلِيمٌ (35) فِي بُيُوتٍ أَذِنَ اللَّهُ أَن تُرْفَعَ وَيُذْكَرَ فِيهَا اسْمُهُ يُسَبِّحُ لَهُ فِيهَا بِالْغُدُوِّ وَالْآصَالِ (36)', 1, '2025-08-29 16:12:16', '2025-08-29 16:12:16', NULL),
(3, 'ماذا بعد', 'وبعدين', 12, '2025-08-29 18:39:33', '2025-08-29 18:39:33', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int NOT NULL,
  `name` varchar(30) NOT NULL,
  `email` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('user','admin') NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`, `createdAt`, `updatedAt`) VALUES
(1, 'amr', 'ga4@gail.com', 'gamal333_aevk5aqr', 'admin', '2025-08-29 13:29:06', '2025-08-29 14:54:00'),
(3, 'gamal', 'gamal5344@gmail.com', 'gamal333_6o5gm2a', 'admin', '2025-08-29 13:31:49', '2025-08-29 13:31:49'),
(4, 'gamal', 'gaal5344@gmail.com', 'gamal333_hmsafhj', 'admin', '2025-08-29 13:32:20', '2025-08-29 13:32:20'),
(6, 'gamal', 'gaal53844@gmail.com', 'gamal333_zjq4g7jj', 'admin', '2025-08-29 13:33:37', '2025-08-29 13:33:37'),
(12, 'gamal', 'gamal200224@gamail.com', 'gamal333_kynf8t4', 'admin', '2025-08-29 15:28:58', '2025-08-29 15:28:58');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `comments`
--
ALTER TABLE `comments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_postId` (`fk_postId`),
  ADD KEY `fk_userId` (`fk_userId`);

--
-- Indexes for table `posts`
--
ALTER TABLE `posts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_userId` (`fk_userId`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `idx_email_unique` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `comments`
--
ALTER TABLE `comments`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=28;

--
-- AUTO_INCREMENT for table `posts`
--
ALTER TABLE `posts`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `comments`
--
ALTER TABLE `comments`
  ADD CONSTRAINT `comments_ibfk_847` FOREIGN KEY (`fk_postId`) REFERENCES `posts` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `comments_ibfk_848` FOREIGN KEY (`fk_userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `posts`
--
ALTER TABLE `posts`
  ADD CONSTRAINT `posts_ibfk_1` FOREIGN KEY (`fk_userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;

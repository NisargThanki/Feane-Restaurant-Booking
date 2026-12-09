-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Sep 22, 2024 at 04:56 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `project-1`
--

-- --------------------------------------------------------

--
-- Table structure for table `admin_login`
--

CREATE TABLE `admin_login` (
  `Admin_id` int(20) NOT NULL,
  `Admin_name` varchar(20) NOT NULL,
  `Admin_pass` varchar(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Demo admin account (change after import)
-- Dumping data for table `admin_login`
--


-- --------------------------------------------------------

--
-- Table structure for table `category`
--

CREATE TABLE `category` (
  `cat_id` int(5) NOT NULL,
  `cat_name` varchar(200) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `category`
--

INSERT INTO `category` (`cat_id`, `cat_name`) VALUES
(64, 'Seafood '),
(65, 'burger '),
(66, ' Veggie');

-- --------------------------------------------------------

--
-- Table structure for table `cities`
--

CREATE TABLE `cities` (
  `city_id` int(11) NOT NULL,
  `city_name` varchar(300) NOT NULL,
  `state_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `cities`
--

INSERT INTO `cities` (`city_id`, `city_name`, `state_id`) VALUES
(1, 'Vishakhapatnam', 1),
(2, 'Vijayawada', 1),
(3, 'Guntur', 1),
(4, 'Nellore', 1),
(5, 'Itanagar', 2),
(6, 'Tawang', 2),
(7, 'Ziro', 2),
(8, 'Bomdila', 2),
(9, 'Guwahati', 3),
(10, 'Silchar', 3),
(11, 'Dibrugarh', 3),
(12, 'Jorhat', 3),
(13, 'Patna', 4),
(14, 'Gaya', 4),
(15, 'Bhagalpur', 4),
(16, 'Muzaffarpur', 4),
(17, 'Raipur', 5),
(18, 'Bilaspur', 5),
(19, 'Durg', 5),
(20, 'Korba', 5),
(21, 'Panaji', 6),
(22, 'Margao', 6),
(23, 'Vasco da Gama', 6),
(24, 'Mapusa', 6),
(25, 'Ahmedabad', 7),
(26, 'Surat', 7),
(27, 'Vadodara', 7),
(28, 'Rajkot', 7),
(29, 'Chandigarh', 8),
(30, 'Gurugram', 8),
(31, 'Faridabad', 8),
(32, 'Panipat', 8),
(33, 'Shimla', 9),
(34, 'Manali', 9),
(35, 'Dharamshala', 9),
(36, 'Solan', 9),
(37, 'Ranchi', 10),
(38, 'Jamshedpur', 10),
(39, 'Dhanbad', 10),
(40, 'Bokaro', 10),
(41, 'Bangalore', 11),
(42, 'Mysore', 11),
(43, 'Mangalore', 11),
(44, 'Hubli', 11),
(45, 'Thiruvananthapuram', 12),
(46, 'Kochi', 12),
(47, 'Kozhikode', 12),
(48, 'Kollam', 12),
(49, 'Bhopal', 13),
(50, 'Indore', 13),
(51, 'Gwalior', 13),
(52, 'Jabalpur', 13),
(53, 'Mumbai', 14),
(54, 'Pune', 14),
(55, 'Nagpur', 14),
(56, 'Nashik', 14),
(57, 'Imphal', 15),
(58, 'Bishnupur', 15),
(59, 'Thoubal', 15),
(60, 'Churachandpur', 15),
(61, 'Shillong', 16),
(62, 'Tura', 16),
(63, 'Nongpoh', 16),
(64, 'Jowai', 16),
(65, 'Aizawl', 17),
(66, 'Lunglei', 17),
(67, 'Saiha', 17),
(68, 'Champhai', 17),
(69, 'Kohima', 18),
(70, 'Dimapur', 18),
(71, 'Mokokchung', 18),
(72, 'Tuensang', 18),
(73, 'Bhubaneswar', 19),
(74, 'Cuttack', 19),
(75, 'Rourkela', 19),
(76, 'Puri', 19),
(77, 'Chandigarh', 20),
(78, 'Ludhiana', 20),
(79, 'Amritsar', 20),
(80, 'Jalandhar', 20),
(81, 'Jaipur', 21),
(82, 'Udaipur', 21),
(83, 'Jodhpur', 21),
(84, 'Kota', 21),
(85, 'Gangtok', 22),
(86, 'Namchi', 22),
(87, 'Geyzing', 22),
(88, 'Mangan', 22),
(89, 'Chennai', 23),
(90, 'Coimbatore', 23),
(91, 'Madurai', 23),
(92, 'Tiruchirappalli', 23),
(93, 'Hyderabad', 24),
(94, 'Warangal', 24),
(95, 'Nizamabad', 24),
(96, 'Khammam', 24),
(97, 'Agartala', 25),
(98, 'Udaipur', 25),
(99, 'Dharmanagar', 25),
(100, 'Kailashahar', 25);

-- --------------------------------------------------------

--
-- Table structure for table `menu`
--

CREATE TABLE `menu` (
  `menu_id` int(20) NOT NULL,
  `cat_id` int(11) NOT NULL,
  `menu_name` varchar(200) NOT NULL,
  `menu_price` int(200) NOT NULL,
  `menu_dis` varchar(5000) NOT NULL,
  `menu_img` blob NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `menu`
--

INSERT INTO `menu` (`menu_id`, `cat_id`, `menu_name`, `menu_price`, `menu_dis`, `menu_img`) VALUES
(7, 64, 'Extravaganza Pizza', 500, 'Dive into a delightful oceanic experience with our Seafood Extravaganza Pizza! This pizza is generously topped with a medley of fresh shrimp, succulent crab sticks, and tender squid, all nestled on a ', 0x66312e706e67),
(8, 65, 'signature burger', 350, 'Our signature burger features a juicy beef patty, melted cheese, crisp lettuce, ripe tomato, and red onion, all nestled in a toasted sesame seed bun. Drizzled with your choice of sauce.', 0x66322e706e67),
(11, 66, 'Veggie Delight', 500, 'Our Veggie Supreme features a crispy base topped with a tangy tomato sauce, a medley of vibrant vegetables like bell peppers, onions, and olives, and generous layers of melted mozzarella cheese. Fresh basil leaves add a touch of aromatic freshness.', 0x66332e706e67),
(12, 66, 'Pasta Salad', 550, 'Our zesty Pasta Salad features a vibrant mix of cavatappi pasta, diced tomatoes, crisp bell peppers, and briny Kalamata olives, all tossed in a tangy vinaigrette dressing.', 0x66342e706e67),
(13, 66, 'fries ', 450, 'Our golden-brown French fries are crispy on the outside and fluffy on the inside, seasoned to perfection with a sprinkle of sea salt. Enjoy them hot and fresh as the perfect side to any meal.', 0x66352e706e67),
(14, 66, 'Pizza', 500, 'Our Classic Pizza features a crispy base topped with a tangy tomato sauce, a medley of vibrant vegetables like bell peppers, onions, and olives, a generous layer of melted mozzarella cheese, and a variety of meats like pepperoni, sausage, and ham. Fresh basil leaves add a touch of aromatic freshness.', 0x66362e706e67),
(15, 65, 'Crispy Chicken', 650, 'Our Crispy Chicken Bacon Clubhouse is a flavor-packed sandwich featuring a crispy chicken fillet, crispy bacon, melted cheese, fresh lettuce, and ripe tomato, all layered between two toasted buns and drizzled with a creamy sauce.', 0x66372e706e67),
(16, 65, 'Chicken Sandwich', 250, 'Our Grilled Chicken Sandwich features a juicy, all-natural chicken breast, seasoned and grilled to perfection, with a slice of melted cheddar cheese, crisp lettuce, and ripe tomato, all nestled in a toasted bun.', 0x66382e706e67),
(17, 66, 'fusilli pasta', 350, 'Our Baked Fusilli is a hearty and satisfying dish featuring tender fusilli pasta baked in a rich tomato sauce, layered with melted mozzarella cheese, and topped with fresh basil leaves.\r\n\r\n\r\n\r\n\r\n\r\n\r\n', 0x66392e706e67);

-- --------------------------------------------------------

--
-- Table structure for table `restaurant_table`
--

CREATE TABLE `restaurant_table` (
  `table_id` int(20) NOT NULL,
  `table_capacity` varchar(200) NOT NULL,
  `table_title` varchar(200) NOT NULL,
  `table_status` varchar(20) NOT NULL DEFAULT 'Available '
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `restaurant_table`
--

INSERT INTO `restaurant_table` (`table_id`, `table_capacity`, `table_title`, `table_status`) VALUES
(1, '4', 'table-1', 'booked'),
(9, '4', 'table-2', 'booked'),
(10, '4', 'table-3', 'Available'),
(11, '4', 'table-4', 'Available'),
(12, '6', 'table-5', 'Available'),
(13, '6', 'table-6', 'Available'),
(14, '6', 'table-7', 'Available'),
(15, '8', 'table-8', 'Available '),
(16, '8', 'table-9', 'Available '),
(17, '8', 'table-10', 'Available ');

-- --------------------------------------------------------

--
-- Table structure for table `sign_up`
--

CREATE TABLE `sign_up` (
  `user_id` int(11) NOT NULL,
  `user_status` varchar(200) NOT NULL DEFAULT 'Deactive',
  `user_name` varchar(200) NOT NULL,
  `user_pass` varchar(200) NOT NULL,
  `user_contact` varchar(200) NOT NULL,
  `user_city` varchar(200) NOT NULL,
  `user_state` varchar(200) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `sign_up`
--


-- --------------------------------------------------------

--
-- Table structure for table `state`
--

CREATE TABLE `state` (
  `state_id` int(11) NOT NULL,
  `state_name` varchar(200) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `state`
--

INSERT INTO `state` (`state_id`, `state_name`) VALUES
(1, 'Andhra Pradesh'),
(2, 'Arunachal Pradesh'),
(3, 'Assam'),
(4, 'Bihar'),
(5, 'Chhattisgarh'),
(6, 'Goa'),
(7, 'Gujarat'),
(8, 'Haryana'),
(9, 'Himachal Pradesh'),
(10, 'Jharkhand'),
(11, 'Karnataka'),
(12, 'Kerala'),
(13, 'Madhya Pradesh'),
(14, 'Maharashtra'),
(15, 'Manipur'),
(16, 'Meghalaya'),
(17, 'Mizoram'),
(18, 'Nagaland'),
(19, 'Odisha'),
(20, 'Punjab'),
(21, 'Rajasthan'),
(22, 'Sikkim'),
(23, 'Tamil Nadu'),
(24, 'Telangana'),
(25, 'Tripura'),
(26, 'Uttar Pradesh'),
(27, 'Uttarakhand'),
(28, 'West Bengal');

-- --------------------------------------------------------

--
-- Table structure for table `table_book`
--

CREATE TABLE `table_book` (
  `booking_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `table_id` int(11) NOT NULL,
  `table_status` varchar(200) NOT NULL DEFAULT 'booked',
  `Time` time NOT NULL,
  `Date` date NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `table_book`
--


-- --------------------------------------------------------

--
-- Table structure for table `user_order`
--

CREATE TABLE `user_order` (
  `order_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `menu_book_id` varchar(200) NOT NULL,
  `menu_quantity` varchar(200) NOT NULL,
  `total` varchar(200) NOT NULL,
  `table_id` int(11) NOT NULL,
  `order_status` varchar(10) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `user_order`
--


--
-- Indexes for dumped tables
--

--
-- Indexes for table `admin_login`
--
ALTER TABLE `admin_login`
  ADD PRIMARY KEY (`Admin_id`);

--
-- Indexes for table `category`
--
ALTER TABLE `category`
  ADD PRIMARY KEY (`cat_id`);

--
-- Indexes for table `cities`
--
ALTER TABLE `cities`
  ADD PRIMARY KEY (`city_id`),
  ADD KEY `state_id` (`state_id`);

--
-- Indexes for table `menu`
--
ALTER TABLE `menu`
  ADD PRIMARY KEY (`menu_id`),
  ADD KEY `cat_id` (`cat_id`);

--
-- Indexes for table `restaurant_table`
--
ALTER TABLE `restaurant_table`
  ADD PRIMARY KEY (`table_id`);

--
-- Indexes for table `sign_up`
--
ALTER TABLE `sign_up`
  ADD PRIMARY KEY (`user_id`);

--
-- Indexes for table `state`
--
ALTER TABLE `state`
  ADD PRIMARY KEY (`state_id`);

--
-- Indexes for table `table_book`
--
ALTER TABLE `table_book`
  ADD PRIMARY KEY (`booking_id`);

--
-- Indexes for table `user_order`
--
ALTER TABLE `user_order`
  ADD PRIMARY KEY (`order_id`),
  ADD KEY `user_id` (`user_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `admin_login`
--
ALTER TABLE `admin_login`
  MODIFY `Admin_id` int(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT for table `category`
--
ALTER TABLE `category`
  MODIFY `cat_id` int(5) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=67;

--
-- AUTO_INCREMENT for table `cities`
--
ALTER TABLE `cities`
  MODIFY `city_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=101;

--
-- AUTO_INCREMENT for table `menu`
--
ALTER TABLE `menu`
  MODIFY `menu_id` int(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- AUTO_INCREMENT for table `restaurant_table`
--
ALTER TABLE `restaurant_table`
  MODIFY `table_id` int(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- AUTO_INCREMENT for table `sign_up`
--
ALTER TABLE `sign_up`
  MODIFY `user_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=37;

--
-- AUTO_INCREMENT for table `state`
--
ALTER TABLE `state`
  MODIFY `state_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=29;

--
-- AUTO_INCREMENT for table `table_book`
--
ALTER TABLE `table_book`
  MODIFY `booking_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=42;

--
-- AUTO_INCREMENT for table `user_order`
--
ALTER TABLE `user_order`
  MODIFY `order_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=124;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `cities`
--
ALTER TABLE `cities`
  ADD CONSTRAINT `cities_ibfk_1` FOREIGN KEY (`state_id`) REFERENCES `state` (`state_id`);

--
-- Constraints for table `menu`
--
ALTER TABLE `menu`
  ADD CONSTRAINT `menu_ibfk_1` FOREIGN KEY (`cat_id`) REFERENCES `category` (`cat_id`);

--
-- Constraints for table `user_order`
--
ALTER TABLE `user_order`
  ADD CONSTRAINT `user_id` FOREIGN KEY (`user_id`) REFERENCES `sign_up` (`user_id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;


-- Demo admin login for local testing only
INSERT INTO `admin_login` (`Admin_id`, `Admin_name`, `Admin_pass`) VALUES (1, 'admin@example.com', 'admin123');

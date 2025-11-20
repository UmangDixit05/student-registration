Overview:-
The Student Registration Module is a web application designed to streamline the student admission process. It allows students to register online by submitting their personal details and uploading necessary proof documents (PDFs) as part of the application process.
This module integrates with a MySQL database to store student records and application data efficiently. The system is built with scalability in mind, making it easy to connect with other modules like merit list generation, admin verification, and college seat management


Installation:-

Clone the Repository:-
git clone https://github.com/UmangDixit05/student-registration.git

Install Dependencies:-
npm install

Setup .env:-
APP_PORT=Your_App_Port
DB_PORT=YOUR_DB_PORT(Mostly 3306)
DB_NAME=YOUR_DB_NAME
DB_USER=YOUR_DB_USER
DB_PASSWORD=YOUR_DB_PASSWORD
DB_NAME=YOUR_DB_NAME(allocation)
JWT_SECRET=your-jwt-secret


Create MySQL Database :- (allocation)

CREATE TABLE `cet_marks` (
  `seat_no` int NOT NULL,
  `maths` decimal(10,7) NOT NULL,
  `phy` decimal(10,7) NOT NULL,
  `chem` decimal(10,7) NOT NULL,
  `total` decimal(10,7) DEFAULT NULL,
  PRIMARY KEY (`seat_no`)
)

CREATE TABLE `jee_marks` (
  `seat_no` int NOT NULL,
  `maths` decimal(10,7) NOT NULL,
  `phy` decimal(10,7) NOT NULL,
  `chem` decimal(10,7) NOT NULL,
  `total` decimal(10,7) DEFAULT NULL,
  PRIMARY KEY (`seat_no`)
)

CREATE TABLE `proofs` (
  `id` int NOT NULL AUTO_INCREMENT,
  `Aadhar` varchar(45) DEFAULT NULL,
  `cet_marksheet` varchar(45) DEFAULT NULL,
  `jee_marksheet` varchar(45) DEFAULT NULL,
  PRIMARY KEY (`id`)
)

CREATE TABLE `stud_info` (
  `id` int NOT NULL,
  `gender` varchar(10) DEFAULT NULL,
  `category` varchar(10) DEFAULT NULL,
  `home` tinyint DEFAULT NULL,
  `phone_no` bigint DEFAULT NULL,
  `hsc` decimal(5,2) DEFAULT NULL,
  `ssc` decimal(5,2) DEFAULT NULL,
  PRIMARY KEY (`id`),
  CONSTRAINT `stud_info_ibfk_1` FOREIGN KEY (`id`) REFERENCES `students` (`id`)
)

CREATE TABLE `students` (
  `id` int NOT NULL AUTO_INCREMENT,
  `stud_name` varchar(100) DEFAULT NULL,
  `application_no` varchar(20) DEFAULT NULL,
  `pass` varchar(100) DEFAULT NULL,
  `jee_seat_no` int DEFAULT NULL,
  `cet_seat_no` int DEFAULT NULL,
  `proof_id` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `application_no` (`application_no`),
  KEY `jee_seat_no` (`jee_seat_no`),
  KEY `cet_seat_no` (`cet_seat_no`),
  KEY `proof_id` (`proof_id`),
  CONSTRAINT `students_ibfk_1` FOREIGN KEY (`jee_seat_no`) REFERENCES `jee_marks` (`seat_no`),
  CONSTRAINT `students_ibfk_2` FOREIGN KEY (`cet_seat_no`) REFERENCES `cet_marks` (`seat_no`),
  CONSTRAINT `students_ibfk_3` FOREIGN KEY (`proof_id`) REFERENCES `proofs` (`id`)
)


Start the server:-
npm start


Technologies Used:-
Javascript, Node.js, Express, Mysql








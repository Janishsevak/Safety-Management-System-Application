CREATE TABLE `incident_investigations` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`incident_id` int NOT NULL,
	`description` text NOT NULL,
	`root_cause` text,
	`created_at` timestamp DEFAULT (now()),
	CONSTRAINT `incident_investigations_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `fir` (
	`id` int AUTO_INCREMENT NOT NULL,
	`fromdepartment` varchar(15),
	`todepartment` varchar(15),
	`dateOfIncident` date,
	`timeOfIncident` time,
	`shift` enum('1','2','3','General'),
	`locationOfIncident` varchar(30),
	`personInvolved` varchar(200),
	`personInjury` varchar(200),
	`description` text,
	`initialAction` text,
	`preliminaryFindings` text,
	`investigationCompletionDate` date,
	`status` enum('pending','approved','rejected') DEFAULT 'pending',
	`preparedBy` varchar(15),
	`userid` int NOT NULL,
	`checkedBy` varchar(15),
	`createdAt` datetime DEFAULT CURRENT_TIMESTAMP,
	`updatedAt` datetime DEFAULT CURRENT_TIMESTAMP,
	CONSTRAINT `fir_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `incident` (
	`incident_id` int AUTO_INCREMENT NOT NULL,
	`fir_id` int NOT NULL,
	`investigation_id` int NOT NULL,
	`safety_incident_report_id` int NOT NULL,
	`reportable_status` enum('Reportable','Non-Reportable') NOT NULL DEFAULT 'Non-Reportable',
	`status` enum('Open','Close') NOT NULL,
	`incident_type` varchar(20) NOT NULL,
	`created_at` timestamp DEFAULT (now()),
	CONSTRAINT `incident_pk` PRIMARY KEY(`incident_id`)
);
--> statement-breakpoint
CREATE TABLE `incident_capa` (
	`id` int AUTO_INCREMENT NOT NULL,
	`incident_id` int NOT NULL,
	`date` date NOT NULL,
	`time` timestamp NOT NULL,
	`incident_type` varchar(20) NOT NULL,
	`department` varchar(30) NOT NULL,
	`location` varchar(50) NOT NULL,
	`description` text NOT NULL,
	`capa` json NOT NULL,
	`responsible_dept` varchar(20) NOT NULL,
	`status` enum('Open','Close') NOT NULL,
	`created_at` timestamp DEFAULT (now()),
	CONSTRAINT `incident_capa_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `incident_damage` (
	`id` int AUTO_INCREMENT NOT NULL,
	`incident_id` int NOT NULL,
	`from_department` varchar(50),
	`to_department` varchar(50),
	`date_of_incident` date NOT NULL,
	`time_of_incident` timestamp NOT NULL,
	`shift` enum('A','B','C','General') NOT NULL,
	`location` varchar(100),
	`brief_description` text NOT NULL,
	`section_head_comments` text,
	`ehs_head_comments` text,
	`created_at` timestamp DEFAULT (now()),
	CONSTRAINT `damage_pk` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `incident_injury_illness` (
	`id` int AUTO_INCREMENT NOT NULL,
	`incident_id` int NOT NULL,
	`from_department` varchar(50),
	`to_department` varchar(50),
	`date_of_incident` date NOT NULL,
	`time_of_incident` timestamp NOT NULL,
	`injured_person_name` varchar(100),
	`employee_code_agency` varchar(100),
	`shift` enum('A','B','C','General') NOT NULL,
	`location` varchar(100),
	`brief_description` text NOT NULL,
	`section_head_comments` text,
	`ehs_head_comments` text,
	`created_at` timestamp DEFAULT (now()),
	CONSTRAINT `injury_illness_pk` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `incident_preventive_actions` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`incident_id` int NOT NULL,
	`capa_id` int NOT NULL,
	`preventive_action` text NOT NULL,
	`identified_by` varchar(255),
	`target_date` varchar(100),
	`created_at` timestamp DEFAULT (now()),
	CONSTRAINT `incident_preventive_actions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `safety_observation_options` (
	`id` int AUTO_INCREMENT NOT NULL,
	`field` varchar(50) NOT NULL,
	`value` varchar(255) NOT NULL,
	`is_active` boolean DEFAULT true,
	`created_at` timestamp DEFAULT (now()),
	CONSTRAINT `safety_observation_options_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `safety_observations` (
	`id` int NOT NULL,
	`reportdate` varchar(255) NOT NULL,
	`department` varchar(255) NOT NULL,
	`hazard` text NOT NULL,
	`observationtype` text NOT NULL,
	`observer_name` varchar(255) NOT NULL,
	`location` text NOT NULL,
	`description` text NOT NULL,
	`corractive_action` text NOT NULL,
	`status` varchar(255) NOT NULL,
	`assignedto` varchar(255) NOT NULL,
	`resposible_dept` varchar(255) NOT NULL,
	`reportedby_id` int,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`editable_until` timestamp NOT NULL,
	`is_locked` boolean NOT NULL DEFAULT false,
	CONSTRAINT `safety_observations_id` PRIMARY KEY(`id`),
	CONSTRAINT `id` UNIQUE(`id`)
);
--> statement-breakpoint
CREATE TABLE `users_table` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL DEFAULT '',
	`employee_id` int NOT NULL,
	`phone` varchar(20) NOT NULL DEFAULT '',
	`department` varchar(255) NOT NULL DEFAULT '',
	`designation` varchar(255) NOT NULL DEFAULT '',
	`reporting_manager` varchar(255) NOT NULL DEFAULT '',
	`location` varchar(255) NOT NULL DEFAULT '',
	`email` varchar(255) NOT NULL DEFAULT '',
	`password` varchar(255) NOT NULL DEFAULT '',
	`role` enum('admin','user','safety_user') NOT NULL DEFAULT 'user',
	`firstaider` enum('yes','no') NOT NULL DEFAULT 'no',
	`firefighter` enum('yes','no') NOT NULL DEFAULT 'no',
	`deletedAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`createdAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updatedAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `users_table_id` PRIMARY KEY(`id`),
	CONSTRAINT `id` UNIQUE(`id`),
	CONSTRAINT `users_table_email_unique` UNIQUE(`email`),
	CONSTRAINT `users_table_employee_id_unique` UNIQUE(`employee_id`)
);
--> statement-breakpoint
ALTER TABLE `fir` ADD CONSTRAINT `fir_userid_users_table_employee_id_fk` FOREIGN KEY (`userid`) REFERENCES `users_table`(`employee_id`) ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE `safety_observations` ADD CONSTRAINT `safety_observations_reportedby_id_users_table_employee_id_fk` FOREIGN KEY (`reportedby_id`) REFERENCES `users_table`(`employee_id`) ON DELETE no action ON UPDATE no action;
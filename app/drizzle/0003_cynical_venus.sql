ALTER TABLE `safety_observations` DROP FOREIGN KEY `safety_observations_reportedby_id_users_table_employee_id_fk`;
--> statement-breakpoint
ALTER TABLE `safety_observations` MODIFY COLUMN `id` int NOT NULL;--> statement-breakpoint
ALTER TABLE `safety_observations` ADD `reportdate` date NOT NULL;--> statement-breakpoint
ALTER TABLE `safety_observations` ADD CONSTRAINT `safety_observations_reportedby_id_users_table_employee_id_fk` FOREIGN KEY (`reportedby_id`) REFERENCES `users_table`(`employee_id`) ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE `safety_observations` DROP COLUMN `report_date`;
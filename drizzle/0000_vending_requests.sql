CREATE TABLE `requests` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`reference` text NOT NULL,
	`request_id` text NOT NULL,
	`payload_hash` text NOT NULL,
	`created_at` text NOT NULL,
	`kind` text NOT NULL,
	`language` text NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`company` text NOT NULL,
	`province` text NOT NULL,
	`city` text NOT NULL,
	`postal_code` text NOT NULL,
	`service` text NOT NULL,
	`phone` text NOT NULL,
	`site_type` text NOT NULL,
	`headcount` text NOT NULL,
	`details` text NOT NULL,
	`consent_version` text NOT NULL,
	`status` text DEFAULT 'new' NOT NULL,
	`fulfillment` text DEFAULT 'unassigned' NOT NULL,
	`assigned_to` text DEFAULT '' NOT NULL,
	`revision` integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `requests_reference_unique` ON `requests` (`reference`);--> statement-breakpoint
CREATE UNIQUE INDEX `requests_request_id_unique` ON `requests` (`request_id`);
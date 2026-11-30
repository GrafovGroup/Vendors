ALTER TABLE `requests` ADD `intent` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `requests` ADD `preferred_contact` text DEFAULT 'email' NOT NULL;--> statement-breakpoint
ALTER TABLE `requests` ADD `place_id` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `requests` ADD `answers` text DEFAULT '{}' NOT NULL;--> statement-breakpoint
ALTER TABLE `requests` ADD `sites` text DEFAULT '[]' NOT NULL;--> statement-breakpoint
ALTER TABLE `requests` ADD `work_notes` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `requests` ADD `partner_decision` text DEFAULT 'pending' NOT NULL;--> statement-breakpoint
ALTER TABLE `requests` ADD `owner` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `requests` ADD `fee_terms` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `requests` ADD `handoff_at` text DEFAULT '' NOT NULL;
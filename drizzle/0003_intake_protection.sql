CREATE TABLE `intake_guard_key` (
	`purpose` text PRIMARY KEY NOT NULL,
	`secret` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `intake_rate_windows` (
	`bucket` text PRIMARY KEY NOT NULL,
	`expires_at` integer NOT NULL,
	`attempts` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `intake_rate_expiry` ON `intake_rate_windows` (`expires_at`);

CREATE TABLE `client_reviews` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`firm` text NOT NULL,
	`email` text NOT NULL,
	`service` text NOT NULL,
	`rating` integer NOT NULL,
	`review` text NOT NULL,
	`created_at` text NOT NULL
);
--> statement-breakpoint
CREATE INDEX `client_reviews_email_created_at` ON `client_reviews` (`email`,`created_at`);
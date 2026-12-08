CREATE TABLE `properties` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`address` text NOT NULL,
	`city` text NOT NULL,
	`state` text(2) NOT NULL,
	`zip` text NOT NULL,
	`property_type` text NOT NULL,
	`status` text NOT NULL,
	`price` integer,
	`description` text NOT NULL,
	`latitude` real NOT NULL,
	`longitude` real NOT NULL,
	`building_sqft` integer,
	`lot_acres` real,
	`year_built` integer,
	`units` integer,
	`cap_rate` real,
	`noi` integer,
	`listed_at` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `properties_property_type_idx` ON `properties` (`property_type`);--> statement-breakpoint
CREATE INDEX `properties_price_idx` ON `properties` (`price`);--> statement-breakpoint
CREATE INDEX `properties_state_idx` ON `properties` (`state`);--> statement-breakpoint
CREATE INDEX `properties_listed_at_idx` ON `properties` (`listed_at`);--> statement-breakpoint
CREATE TABLE `property_images` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`property_id` integer NOT NULL,
	`url` text NOT NULL,
	`sort_order` integer NOT NULL,
	FOREIGN KEY (`property_id`) REFERENCES `properties`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `property_images_property_sort_idx` ON `property_images` (`property_id`,`sort_order`);
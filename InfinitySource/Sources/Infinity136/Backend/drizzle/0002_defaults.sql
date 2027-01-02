ALTER TABLE devices ADD COLUMN nickname TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE service ADD COLUMN default_create INTEGER NOT NULL DEFAULT 0 CHECK(default_create IN (0,1));
--> statement-breakpoint
ALTER TABLE service ADD COLUMN default_export INTEGER NOT NULL DEFAULT 0 CHECK(default_export IN (0,1));
--> statement-breakpoint
ALTER TABLE service ADD COLUMN background TEXT NOT NULL DEFAULT '';

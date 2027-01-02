ALTER TABLE devices ADD COLUMN mode TEXT NOT NULL DEFAULT 'full';
--> statement-breakpoint
ALTER TABLE devices ADD COLUMN can_create INTEGER NOT NULL DEFAULT 1;
--> statement-breakpoint
ALTER TABLE devices ADD COLUMN locks TEXT NOT NULL DEFAULT '[]';
--> statement-breakpoint
CREATE TABLE service (
 id INTEGER PRIMARY KEY CHECK(id=1),
 revision INTEGER NOT NULL,
 paused INTEGER NOT NULL DEFAULT 0,
 waiting INTEGER NOT NULL DEFAULT 0,
 notice TEXT NOT NULL DEFAULT '',
 update_url TEXT NOT NULL DEFAULT '',
 files TEXT NOT NULL DEFAULT '[]'
);

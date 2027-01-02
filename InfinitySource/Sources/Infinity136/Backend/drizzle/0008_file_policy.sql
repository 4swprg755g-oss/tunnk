ALTER TABLE service ADD COLUMN file_policy TEXT NOT NULL DEFAULT '{}';
--> statement-breakpoint
CREATE TABLE inherited_exports (
 id TEXT PRIMARY KEY,
 used INTEGER NOT NULL DEFAULT 0 CHECK(used>=0)
);

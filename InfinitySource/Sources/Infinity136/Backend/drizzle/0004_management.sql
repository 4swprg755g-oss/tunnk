ALTER TABLE devices ADD COLUMN cohort TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE devices ADD COLUMN private_note TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE devices ADD COLUMN seen INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE devices ADD COLUMN build INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE devices ADD COLUMN creates INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE devices ADD COLUMN exports INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE service ADD COLUMN min_build INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
CREATE TABLE activity (
 seq INTEGER PRIMARY KEY AUTOINCREMENT,
 device TEXT NOT NULL REFERENCES devices(id) ON DELETE CASCADE,
 at INTEGER NOT NULL,
 action TEXT NOT NULL
);
--> statement-breakpoint
CREATE INDEX activity_device ON activity(device,seq DESC);
--> statement-breakpoint
CREATE TABLE vouchers (
 id TEXT PRIMARY KEY,
 digest TEXT NOT NULL UNIQUE,
 suffix TEXT NOT NULL,
 issued INTEGER NOT NULL,
 deadline INTEGER NOT NULL,
 duration INTEGER NOT NULL,
 quota INTEGER NOT NULL,
 can_create INTEGER NOT NULL,
 redeemed INTEGER NOT NULL DEFAULT 0,
 owner TEXT NOT NULL DEFAULT '',
 claim TEXT NOT NULL DEFAULT '',
 revoked INTEGER NOT NULL DEFAULT 0
);
--> statement-breakpoint
CREATE TABLE usage_totals (
 action TEXT PRIMARY KEY,
 total INTEGER NOT NULL DEFAULT 0
);

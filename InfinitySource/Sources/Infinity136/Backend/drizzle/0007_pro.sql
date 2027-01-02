ALTER TABLE devices ADD COLUMN tags TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE devices ADD COLUMN hours TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE devices ADD COLUMN beta INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE devices ADD COLUMN registered INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE devices ADD COLUMN memo TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE devices ADD COLUMN star INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE vouchers ADD COLUMN cohort TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE vouchers ADD COLUMN stack INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
CREATE TABLE recycle (id TEXT PRIMARY KEY, removed INTEGER NOT NULL, data TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE studio (id INTEGER PRIMARY KEY CHECK(id=1),revision INTEGER NOT NULL,layout TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE security (id INTEGER PRIMARY KEY CHECK(id=1), key_hash TEXT NOT NULL DEFAULT '', otp TEXT NOT NULL DEFAULT '', last_tick INTEGER NOT NULL DEFAULT 0, failures INTEGER NOT NULL DEFAULT 0, retry INTEGER NOT NULL DEFAULT 0, generation INTEGER NOT NULL DEFAULT 1);
--> statement-breakpoint
CREATE TABLE logins (id TEXT PRIMARY KEY, secret TEXT NOT NULL UNIQUE, label TEXT NOT NULL, issued INTEGER NOT NULL, until INTEGER NOT NULL, revoked INTEGER NOT NULL DEFAULT 0);
--> statement-breakpoint
CREATE TABLE entries (seq INTEGER PRIMARY KEY AUTOINCREMENT,kind TEXT NOT NULL, owner TEXT NOT NULL, title TEXT NOT NULL, detail TEXT NOT NULL, amount INTEGER NOT NULL, url TEXT NOT NULL, stamp INTEGER NOT NULL, deadline INTEGER NOT NULL, closed INTEGER NOT NULL DEFAULT 0, extra TEXT NOT NULL DEFAULT '');
--> statement-breakpoint
CREATE INDEX entry_filter ON entries(kind,seq DESC);
--> statement-breakpoint
CREATE TABLE answers (seq INTEGER NOT NULL REFERENCES entries(seq) ON DELETE CASCADE, owner TEXT NOT NULL REFERENCES devices(id) ON DELETE CASCADE, vote INTEGER NOT NULL, PRIMARY KEY(seq,owner));
--> statement-breakpoint
CREATE TABLE telemetry (day INTEGER NOT NULL, build INTEGER NOT NULL, kind TEXT NOT NULL, total INTEGER NOT NULL, PRIMARY KEY(day,build,kind));
--> statement-breakpoint
ALTER TABLE shared_files ADD COLUMN limit_count INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE shared_files ADD COLUMN hits INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE shared_files ADD COLUMN expires INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE shared_files ADD COLUMN verifier TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE shared_files ADD COLUMN fingerprint TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
CREATE UNIQUE INDEX unique_copy ON shared_files(owner,fingerprint) WHERE fingerprint!='';
--> statement-breakpoint
CREATE TABLE uploads (id TEXT PRIMARY KEY,owner TEXT NOT NULL REFERENCES devices(id) ON DELETE CASCADE, name TEXT NOT NULL,bytes INTEGER NOT NULL,started INTEGER NOT NULL,verifier TEXT NOT NULL, hits INTEGER NOT NULL, days INTEGER NOT NULL, features TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE segments (id TEXT NOT NULL,part INTEGER NOT NULL,hash TEXT NOT NULL,content TEXT NOT NULL,PRIMARY KEY(id,part));
--> statement-breakpoint
CREATE TABLE reads (secret TEXT PRIMARY KEY, seq INTEGER NOT NULL REFERENCES shared_files(seq) ON DELETE CASCADE, until INTEGER NOT NULL);

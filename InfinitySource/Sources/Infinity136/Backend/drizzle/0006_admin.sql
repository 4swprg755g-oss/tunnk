ALTER TABLE devices ADD COLUMN undo_state TEXT NOT NULL DEFAULT '{}';
--> statement-breakpoint
ALTER TABLE messages ADD COLUMN audience TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE messages ADD COLUMN audience_size INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE messages ADD COLUMN send_token TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
CREATE INDEX messages_audience ON messages(audience,target,seq DESC);
--> statement-breakpoint
CREATE TABLE message_members (
 seq INTEGER NOT NULL REFERENCES messages(seq) ON DELETE CASCADE,
 device TEXT NOT NULL REFERENCES devices(id) ON DELETE CASCADE,
 PRIMARY KEY(seq,device)
);
--> statement-breakpoint
CREATE INDEX member_inbox ON message_members(device,seq DESC);
--> statement-breakpoint
CREATE TABLE usage_daily (
 day TEXT NOT NULL PRIMARY KEY,
 creates INTEGER NOT NULL DEFAULT 0,
 exports INTEGER NOT NULL DEFAULT 0
);
--> statement-breakpoint
CREATE INDEX device_expiry ON devices(expires);
--> statement-breakpoint
CREATE TABLE shared_files (
 seq INTEGER PRIMARY KEY AUTOINCREMENT,
 owner TEXT NOT NULL REFERENCES devices(id) ON DELETE CASCADE,
 nonce TEXT NOT NULL,
 stamp TEXT NOT NULL,
 name TEXT NOT NULL,
 bytes INTEGER NOT NULL,
 sent INTEGER NOT NULL,
 payload TEXT NOT NULL,
 UNIQUE(owner,nonce)
);
--> statement-breakpoint
CREATE INDEX shared_file_date ON shared_files(sent);

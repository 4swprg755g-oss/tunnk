CREATE TABLE messages (
 seq INTEGER PRIMARY KEY AUTOINCREMENT,
 nonce TEXT UNIQUE NOT NULL,
 target TEXT REFERENCES devices(id) ON DELETE CASCADE,
 sent INTEGER NOT NULL,
 body TEXT NOT NULL,
 withdrawn INTEGER NOT NULL DEFAULT 0
);
--> statement-breakpoint
CREATE INDEX messages_by_target ON messages(target,seq DESC);
--> statement-breakpoint
CREATE TABLE message_reads (
 seq INTEGER NOT NULL REFERENCES messages(seq) ON DELETE CASCADE,
 device TEXT NOT NULL REFERENCES devices(id) ON DELETE CASCADE,
 opened INTEGER NOT NULL,
 PRIMARY KEY(seq,device)
);
--> statement-breakpoint
CREATE INDEX message_reads_device ON message_reads(device);

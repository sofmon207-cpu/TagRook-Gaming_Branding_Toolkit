CREATE TABLE accounts (
 owner TEXT PRIMARY KEY,
 interest TEXT CHECK(interest IN ('Creator','Team')),
 txn TEXT UNIQUE,
 subscription TEXT UNIQUE,
 plan TEXT CHECK(plan IN ('Creator','Team')),
 valid_until INTEGER DEFAULT 0,
 checked INTEGER DEFAULT 0,
 locked INTEGER DEFAULT 0
);
--> statement-breakpoint
CREATE TABLE sets (
 owner TEXT NOT NULL,
 day TEXT NOT NULL,
 nonce TEXT NOT NULL,
 seed TEXT NOT NULL,
 created INTEGER NOT NULL,
 PRIMARY KEY(owner,nonce)
);
--> statement-breakpoint
CREATE INDEX daily_usage ON sets(owner,day);

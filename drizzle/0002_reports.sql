CREATE TABLE feedback (
 owner TEXT PRIMARY KEY,
 message TEXT NOT NULL CHECK(length(message) BETWEEN 5 AND 800),
 submitted INTEGER NOT NULL
);

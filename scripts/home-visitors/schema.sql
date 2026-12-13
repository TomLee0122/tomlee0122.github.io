-- A browser hash is sufficient for all-time deduplication.
CREATE TABLE IF NOT EXISTS visitors (
  id TEXT PRIMARY KEY,
  first_day TEXT NOT NULL
) WITHOUT ROWID;

-- Count a new browser in exactly one month, even for concurrent first visits.
CREATE TABLE IF NOT EXISTS months (
  month TEXT PRIMARY KEY,
  first_day TEXT NOT NULL,
  total INTEGER NOT NULL
) WITHOUT ROWID;

CREATE TRIGGER IF NOT EXISTS new_visitor AFTER INSERT ON visitors
BEGIN
  INSERT INTO months (month, first_day, total)
  VALUES (substr(NEW.first_day, 1, 7), NEW.first_day, 1)
  ON CONFLICT(month) DO UPDATE SET total = total + 1;
END;

-- Two 30-day windows, including today. The primary key supports date ranges.
CREATE TABLE IF NOT EXISTS daily (
  day TEXT NOT NULL,
  id TEXT NOT NULL,
  PRIMARY KEY (day, id)
) WITHOUT ROWID;

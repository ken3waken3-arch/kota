CREATE TABLE IF NOT EXISTS shared_search_daily (
  day TEXT NOT NULL,
  card_id TEXT NOT NULL,
  count INTEGER NOT NULL DEFAULT 0 CHECK (count >= 0),
  PRIMARY KEY (day, card_id)
);

CREATE INDEX IF NOT EXISTS idx_shared_search_daily_day_card
  ON shared_search_daily (day, card_id);

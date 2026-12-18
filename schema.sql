-- TOBESUKI 味印バックアップ用テーブル
-- 端末ごとのID(device_id)をキーに、味印(店舗IDの配列)をJSON文字列として保存する
CREATE TABLE IF NOT EXISTS stamp_backups (
  device_id TEXT PRIMARY KEY,
  store_ids TEXT NOT NULL DEFAULT '[]',
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- 訪問者ID・位置情報を保持しない、日本時間の日別集計。
CREATE TABLE IF NOT EXISTS pilot_event_daily (
  day TEXT NOT NULL,
  store_id TEXT NOT NULL,
  event TEXT NOT NULL,
  next_store_id TEXT NOT NULL DEFAULT '',
  total INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, store_id, event, next_store_id)
);
CREATE INDEX IF NOT EXISTS pilot_event_store_day ON pilot_event_daily (store_id, day);

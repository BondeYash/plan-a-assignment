CREATE TABLE IF NOT EXISTS appointments (
  id             UUID PRIMARY KEY,
  name           TEXT NOT NULL,
  phone          CHAR(10) NOT NULL,
  preferred_date DATE NOT NULL,
  service        TEXT NOT NULL,
  message        TEXT NOT NULL DEFAULT '',
  created_at     TIMESTAMPTZ NOT NULL
);

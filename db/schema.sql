-- Solari Sea Safari — Cloudflare D1 schema (SQLite)

CREATE TABLE IF NOT EXISTS Slot (
  id       TEXT PRIMARY KEY,
  date     TEXT NOT NULL,
  time     TEXT NOT NULL,
  capacity INTEGER NOT NULL DEFAULT 40,
  UNIQUE (date, time)
);

CREATE TABLE IF NOT EXISTS Booking (
  id              TEXT PRIMARY KEY,
  ref             TEXT NOT NULL UNIQUE,
  packageName     TEXT NOT NULL DEFAULT 'Full Day Experience',
  date            TEXT NOT NULL,
  time            TEXT NOT NULL,
  adults          INTEGER NOT NULL,
  children        INTEGER NOT NULL DEFAULT 0,
  totalAmount     INTEGER NOT NULL,
  currency        TEXT NOT NULL DEFAULT 'AED',
  status          TEXT NOT NULL DEFAULT 'PENDING',
  paymentIntentId TEXT UNIQUE,
  name            TEXT NOT NULL,
  email           TEXT NOT NULL,
  phone           TEXT NOT NULL,
  country         TEXT,
  requests        TEXT,
  createdAt       TEXT NOT NULL DEFAULT (datetime('now')),
  slotId          TEXT NOT NULL REFERENCES Slot(id)
);

CREATE INDEX IF NOT EXISTS idx_booking_slot ON Booking (slotId, status);

CREATE TABLE IF NOT EXISTS Enquiry (
  id         TEXT PRIMARY KEY,
  type       TEXT NOT NULL DEFAULT 'GENERAL',
  name       TEXT NOT NULL,
  email      TEXT NOT NULL,
  phone      TEXT,
  bookingRef TEXT,
  message    TEXT NOT NULL,
  status     TEXT NOT NULL DEFAULT 'OPEN',
  createdAt  TEXT NOT NULL DEFAULT (datetime('now'))
);

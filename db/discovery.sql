-- Apply to the existing D1 database before enabling DISCOVERY_ENABLED.
CREATE TABLE IF NOT EXISTS discovery_requests (
 id TEXT PRIMARY KEY, fingerprint TEXT NOT NULL, slot INTEGER NOT NULL,
 status TEXT NOT NULL, response TEXT, created_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS discovery_host_lock (host TEXT PRIMARY KEY, request_id TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS discovery_cache (date TEXT PRIMARY KEY, slots TEXT NOT NULL, expires INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS discovery_budget (day TEXT PRIMARY KEY, calls INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS discovery_rate (key TEXT PRIMARY KEY, count INTEGER NOT NULL DEFAULT 0);
-- An ambiguous booking keeps the host lock until an operator reconciles it against Zoho.
-- Never delete an ambiguous lock without checking whether Zoho created the appointment.

-- Hourly abuse-control counters with explicit expiry buckets for maintenance.
CREATE TABLE IF NOT EXISTS discovery_rate_windows (
 scope TEXT NOT NULL, bucket INTEGER NOT NULL, actor TEXT NOT NULL,
 count INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(scope,bucket,actor)
);

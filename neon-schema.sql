BEGIN;
CREATE SCHEMA IF NOT EXISTS nlh_store;
CREATE SCHEMA IF NOT EXISTS nlh_connect;
CREATE TABLE IF NOT EXISTS nlh_store.store (
 id integer PRIMARY KEY CHECK(id=1), owner text NOT NULL,
 data text NOT NULL CHECK(jsonb_typeof(data::jsonb)='object'), version integer NOT NULL
);
CREATE TABLE IF NOT EXISTS nlh_connect.workers (
 id text PRIMARY KEY, name text NOT NULL, phone text NOT NULL,
 areas text NOT NULL CHECK(jsonb_typeof(areas::jsonb)='array'),
 jobs text NOT NULL CHECK(jsonb_typeof(jobs::jsonb)='array'),
 bio text NOT NULL, status text NOT NULL, created bigint NOT NULL, extra text
);
CREATE TABLE IF NOT EXISTS nlh_connect.reviews (
 id text PRIMARY KEY, worker text NOT NULL REFERENCES nlh_connect.workers(id) ON DELETE CASCADE,
 author text NOT NULL, rating integer NOT NULL CHECK(rating BETWEEN 1 AND 5),
 body text NOT NULL, status text NOT NULL, created bigint NOT NULL
);
CREATE INDEX IF NOT EXISTS nlh_review_lookup ON nlh_connect.reviews(worker,created DESC);
CREATE INDEX IF NOT EXISTS nlh_worker_listing ON nlh_connect.workers(status,created DESC);
COMMIT;

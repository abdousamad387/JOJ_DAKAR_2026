-- Phase 2 : extensions spatiales, schemas et role applicatif
-- A executer connecte sur la base ids_joj2026
-- Necessite la variable psql :geoserver_ro_password, ex. :
--   psql -U postgres -d ids_joj2026 -v geoserver_ro_password="$env:GEOSERVER_RO_PASSWORD" -f 02_extensions_schemas_roles.sql

CREATE EXTENSION IF NOT EXISTS postgis;
CREATE EXTENSION IF NOT EXISTS postgis_topology;
CREATE EXTENSION IF NOT EXISTS pgrouting;

CREATE SCHEMA IF NOT EXISTS reference; -- limites, voirie, bati, transport de base
CREATE SCHEMA IF NOT EXISTS joj;       -- sites, zones, acces, incidents (thematique)

DO $$
BEGIN
  IF NOT EXISTS (SELECT FROM pg_catalog.pg_roles WHERE rolname = 'geoserver_ro') THEN
    CREATE ROLE geoserver_ro LOGIN PASSWORD :'geoserver_ro_password';
  END IF;
END
$$;

GRANT USAGE ON SCHEMA reference, joj TO geoserver_ro;
GRANT SELECT ON ALL TABLES IN SCHEMA reference, joj TO geoserver_ro;
ALTER DEFAULT PRIVILEGES IN SCHEMA reference, joj
  GRANT SELECT ON TABLES TO geoserver_ro;

SELECT postgis_full_version();

-- Local, disposable PostgreSQL setup for the Petclinic backend.
--
-- Runs once on first container init (empty data directory). The application
-- database (petclinic) is created from POSTGRES_DB; this script adds the
-- dedicated integration-test database (petclinic_test).
--
-- DATABASE_URL      -> postgres://petclinic:petclinic@localhost:5432/petclinic
-- TEST_DATABASE_URL -> postgres://petclinic:petclinic@localhost:5432/petclinic_test
--
-- Both databases are disposable. Never point DATABASE_URL or TEST_DATABASE_URL
-- at a shared or production database.

SELECT 'CREATE DATABASE petclinic_test OWNER petclinic'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'petclinic_test')\gexec

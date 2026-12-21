-- Veterinarians table (legacy sample dataset only)
CREATE TABLE IF NOT EXISTS vets (
    id SERIAL PRIMARY KEY,
    first_name VARCHAR(80) NOT NULL,
    last_name  VARCHAR(80) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_vets_last_name ON vets (last_name);
CREATE INDEX IF NOT EXISTS idx_vets_first_name ON vets (first_name);

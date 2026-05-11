import { Client } from "pg";

const connectionString = process.env.DATABASE_URL || process.env.POSTGRES_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL or POSTGRES_URL is not set.");
}

const client = new Client({
  connectionString,
  ssl: { rejectUnauthorized: false },
});

const query = `
  CREATE TABLE IF NOT EXISTS members (
    id SERIAL PRIMARY KEY,
    icon_label TEXT NOT NULL,
    name TEXT NOT NULL,
    grade TEXT NOT NULL,
    course TEXT NOT NULL,
    favorite TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );
`;

try {
  await client.connect();
  await client.query(query);
  console.log("members table is ready.");
} finally {
  await client.end();
}

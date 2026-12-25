// DEPRECATED: Neon (Postgres) + Drizzle is no longer used. The app now uses MongoDB
// (see utils/mongodb.js and app/actions/). Kept for reference only; nothing imports this file.
// Running it needs drizzle-orm / drizzle-kit, which were removed from package.json.

import { defineConfig } from "drizzle-kit";

/** @type {import('drizzle-kit').Config} */
export default defineConfig({
  dialect: "postgresql",
  schema: "./utils/schema.deprecated.js",
  dbCredentials: {
    url: process.env.NEON_DATABASE_URL,
  },
});

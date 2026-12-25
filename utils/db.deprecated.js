// DEPRECATED: Neon (Postgres) + Drizzle is no longer used. The app now uses MongoDB
// (see utils/mongodb.js and app/actions/). Kept for reference only; nothing imports this file.
// Running it needs drizzle-orm / drizzle-kit, which were removed from package.json.

import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema.deprecated";

const sql = neon(process.env.NEON_DATABASE_URL);
export const db = drizzle(sql, { schema });

// One-time copy of all data from Neon (Postgres) to MongoDB.
// Run:  node --env-file=.env.local scripts/migrate-neon-to-mongo.mjs
// Safe to run more than once: rows already copied are updated, not duplicated.
import { neon } from "@neondatabase/serverless";
import { MongoClient } from "mongodb";

const neonUrl = process.env.NEON_DATABASE_URL ?? process.env.NEXT_PUBLIC_DATABASE_URL;
const mongoUrl = process.env.MONGODB_URI;
if (!neonUrl) throw new Error("Set NEON_DATABASE_URL (or NEXT_PUBLIC_DATABASE_URL)");
if (!mongoUrl) throw new Error("Set MONGODB_URI");

const sql = neon(neonUrl);
const client = await new MongoClient(mongoUrl).connect();
const db = client.db();

try {
  const interviews = await sql`SELECT * FROM "mockInterview" ORDER BY id`;
  for (const { id, ...row } of interviews) {
    await db
      .collection("mockInterviews")
      .updateOne({ mockId: row.mockId }, { $set: { ...row, neonId: id } }, { upsert: true });
  }
  console.log(`mockInterviews: copied ${interviews.length}`);

  const answers = await sql`SELECT * FROM "userAnswer" ORDER BY id`;
  for (const { id, mockId, ...row } of answers) {
    await db
      .collection("userAnswers")
      .updateOne(
        { neonId: id },
        { $set: { ...row, mockIdRef: mockId, neonId: id } },
        { upsert: true }
      );
  }
  console.log(`userAnswers: copied ${answers.length}`);

  const counts = {
    mockInterviews: await db.collection("mockInterviews").countDocuments({ neonId: { $exists: true } }),
    userAnswers: await db.collection("userAnswers").countDocuments({ neonId: { $exists: true } }),
  };
  console.log("In Mongo now (migrated rows):", counts);
} finally {
  await client.close();
}

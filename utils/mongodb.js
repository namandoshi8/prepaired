import "server-only";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("MONGODB_URI is not set in .env.local");

// Reuse one client across hot reloads in dev and across requests in prod.
const globalForMongo = globalThis;
const clientPromise =
  globalForMongo._mongoClientPromise ??
  (globalForMongo._mongoClientPromise = new MongoClient(uri).connect());

let indexesReady;

async function getDb() {
  const db = (await clientPromise).db();
  indexesReady ??= Promise.all([
    db.collection("users").createIndex({ email: 1 }, { unique: true }),
    db.collection("mockInterviews").createIndex({ mockId: 1 }, { unique: true }),
    db.collection("mockInterviews").createIndex({ createdBy: 1, _id: -1 }),
    db.collection("userAnswers").createIndex({ mockIdRef: 1, _id: 1 }),
  ]);
  await indexesReady;
  return db;
}

export const getUsersCollection = async () => (await getDb()).collection("users");
export const getInterviewsCollection = async () =>
  (await getDb()).collection("mockInterviews");
export const getAnswersCollection = async () =>
  (await getDb()).collection("userAnswers");

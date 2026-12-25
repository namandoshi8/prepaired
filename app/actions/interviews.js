"use server";

import moment from "moment";
import { v4 as uuidv4 } from "uuid";
import { getCurrentUser } from "@/utils/auth";
import { getAnswersCollection, getInterviewsCollection } from "@/utils/mongodb";
import { answerFeedback, generateQuestions } from "@/utils/gemini";

// Every action reads the user from the JWT cookie on the server, so the browser
// can never ask for, or write to, another user's data.
async function requireUser() {
  const user = await getCurrentUser();
  if (!user) throw new Error("Not signed in");
  return user;
}

// Limit text sent to Gemini so the endpoint can't be used to burn the API quota.
function cleanText(value, max, field) {
  const text = String(value ?? "").trim();
  if (text.length > max) throw new Error(`${field} is too long (max ${max} characters)`);
  return text;
}

// Mongo documents -> plain objects that can be sent to client components.
const toPlain = ({ _id, ...rest }) => ({ id: _id.toString(), ...rest });

async function findOwnInterview(mockId, email) {
  const interviews = await getInterviewsCollection();
  return interviews.findOne({ mockId: String(mockId), createdBy: email });
}

// Generates the questions with Gemini on the server, then saves the interview.
export async function createInterview({ jobPosition, jobDescription, jobExperience }) {
  const user = await requireUser();
  const details = {
    jobPosition: cleanText(jobPosition, 200, "Job position"),
    jobDescription: cleanText(jobDescription, 2000, "Job description"),
    jobExperience: cleanText(jobExperience, 20, "Experience"),
  };
  if (!details.jobPosition || !details.jobDescription || !details.jobExperience)
    throw new Error("Please fill in all fields");

  const questions = await generateQuestions(details);
  const mockId = uuidv4();
  const interviews = await getInterviewsCollection();
  await interviews.insertOne({
    mockId,
    ...details,
    jsonMockResponse: JSON.stringify(questions),
    createdBy: user.email,
    createdAt: moment().format("DD-MM-YYYY"),
  });
  return { mockId };
}

export async function listInterviews() {
  const user = await requireUser();
  const interviews = await getInterviewsCollection();
  const docs = await interviews
    .find({ createdBy: user.email })
    .sort({ _id: -1 })
    .toArray();
  return docs.map(toPlain);
}

// Returns the interview, or null if it doesn't exist or belongs to someone else.
export async function getInterview(mockId) {
  const user = await requireUser();
  const doc = await findOwnInterview(mockId, user.email);
  return doc ? toPlain(doc) : null;
}

// The question and ideal answer are read from the saved interview, not trusted
// from the browser. Gemini rates the answer on the server.
export async function saveAnswer({ mockId, questionIndex, userAnswer }) {
  const user = await requireUser();
  const interview = await findOwnInterview(mockId, user.email);
  if (!interview) throw new Error("Interview not found");

  const item = JSON.parse(interview.jsonMockResponse)[Number(questionIndex)];
  if (!item) throw new Error("Question not found");

  const answerText = cleanText(userAnswer, 5000, "Answer");
  const { rating, feedback } = await answerFeedback({
    question: item.question,
    userAnswer: answerText,
  });

  const answers = await getAnswersCollection();
  await answers.insertOne({
    mockIdRef: String(mockId),
    question: item.question,
    correctAnswer: item.answer ?? null,
    userAnswer: answerText,
    rating,
    feedback,
    userEmail: user.email,
    createdAt: moment().format("DD-MM-YYYY"),
  });
  return { rating, feedback };
}

export async function getFeedback(mockId) {
  const user = await requireUser();
  if (!(await findOwnInterview(mockId, user.email))) return [];
  const answers = await getAnswersCollection();
  const docs = await answers
    .find({ mockIdRef: String(mockId) })
    .sort({ _id: 1 })
    .toArray();
  return docs.map(toPlain);
}

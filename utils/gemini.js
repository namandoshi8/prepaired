import "server-only";
import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) throw new Error("GEMINI_API_KEY is not set in .env.local");

const model = new GoogleGenerativeAI(apiKey).getGenerativeModel({
  model: process.env.GEMINI_MODEL || "gemini-flash-latest",
  generationConfig: {
    temperature: 1,
    topP: 0.95,
    topK: 40,
    maxOutputTokens: 8192,
    responseMimeType: "application/json",
  },
});

// Retry briefly when Gemini is overloaded (503) or rate-limited (429).
async function generateWithRetry(prompt, attempts = 3) {
  for (let i = 1; ; i++) {
    try {
      return await model.generateContent(prompt);
    } catch (err) {
      if (i >= attempts || ![429, 503].includes(err?.status)) throw err;
      await new Promise((r) => setTimeout(r, 1000 * 2 ** i));
    }
  }
}

async function askForJson(prompt) {
  const result = await generateWithRetry(prompt);
  const text = result.response
    .text()
    .replace(/```json|```/g, "")
    .trim();
  return JSON.parse(text);
}

// Returns [{ question, answer }, ...] (5 items).
export async function generateQuestions({ jobPosition, jobDescription, jobExperience }) {
  const prompt = `Job Position: ${jobPosition}, Job Description: ${jobDescription}, Years of Experience: ${jobExperience}. Based on this information, provide 5 interview questions with ideal answers. Return only a JSON array of objects with the fields "question" and "answer".`;
  const questions = await askForJson(prompt);
  if (!Array.isArray(questions) || !questions.every((q) => q?.question && q?.answer))
    throw new Error("Gemini returned questions in an unexpected format");
  return questions.map(({ question, answer }) => ({
    question: String(question),
    answer: String(answer),
  }));
}

// Returns { rating, feedback }.
export async function answerFeedback({ question, userAnswer }) {
  const prompt = `Question: ${question}, User Answer: ${userAnswer || "No Answer Provided"}. Depending on the answer, give the user feedback and areas of improvement in 50-80 words, along with a rating out of 5. Return only a JSON object with the fields "rating" (a number from 0 to 5) and "feedback" (a string).`;
  const result = await askForJson(prompt);
  const item = Array.isArray(result) ? result[0] : result; // tolerate [ {...} ]
  if (item?.rating == null || !item?.feedback)
    throw new Error("Gemini returned feedback in an unexpected format");
  return { rating: String(item.rating), feedback: String(item.feedback) };
}

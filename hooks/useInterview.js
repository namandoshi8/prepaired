"use client";

// Shared app logic for every design (current site + concepts A/B/C).
// Each design only changes how things look; behavior lives here.

import { useActionState, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { signIn, signUp } from "@/app/actions/auth";
import {
  createInterview,
  getFeedback,
  getInterview,
  listInterviews,
} from "@/app/actions/interviews";
import { useAuth } from "@/components/AuthProvider";

export function useAuthForm(mode, defaultRedirect = "/dashboard") {
  const isSignUp = mode === "sign-up";
  const [state, formAction, pending] = useActionState(isSignUp ? signUp : signIn, {});
  const redirectTo = useSearchParams().get("redirectTo") ?? defaultRedirect;
  return { isSignUp, state, formAction, pending, redirectTo };
}

export function useInterviewList() {
  const { user } = useAuth();
  const [interviews, setInterviews] = useState(null); // null = loading
  useEffect(() => {
    if (!user) return;
    listInterviews()
      .then(setInterviews)
      .catch((err) => {
        console.error(err);
        setInterviews([]);
      });
  }, [user]);
  return interviews;
}

export function useCreateInterview(basePath = "") {
  const router = useRouter();
  const [fields, setFields] = useState({ jobPosition: "", jobDescription: "", jobExperience: "" });
  const [loading, setLoading] = useState(false);
  const setField = (name) => (e) => setFields((f) => ({ ...f, [name]: e.target.value }));

  async function submit(e) {
    e?.preventDefault();
    setLoading(true);
    try {
      const { mockId } = await createInterview(fields);
      router.push(`${basePath}/dashboard/interview/${mockId}`);
      return true;
    } catch (err) {
      console.error(err);
      toast("Could not generate the interview. Please try again.");
      setLoading(false);
      return false;
    }
  }
  return { fields, setField, submit, loading };
}

export function useInterview(mockId) {
  const [interview, setInterview] = useState(undefined); // undefined = loading, null = not found
  useEffect(() => {
    if (!mockId) return;
    getInterview(mockId)
      .then(setInterview)
      .catch((err) => {
        console.error(err);
        setInterview(null);
      });
  }, [mockId]);
  let questions = [];
  try {
    questions = interview ? JSON.parse(interview.jsonMockResponse) : [];
  } catch {}
  return { interview, questions, loading: interview === undefined };
}

export function useFeedback(mockId) {
  const [answers, setAnswers] = useState(null);
  useEffect(() => {
    if (!mockId) return;
    getFeedback(mockId)
      .then(setAnswers)
      .catch((err) => {
        console.error(err);
        setAnswers([]);
      });
  }, [mockId]);
  const ratings = (answers ?? []).map((a) => Number(a.rating)).filter((n) => !Number.isNaN(n));
  const average = ratings.length ? ratings.reduce((a, b) => a + b, 0) / ratings.length : 0;
  return { answers, average };
}

export function ratingTier(rating) {
  const r = Number(rating);
  return r >= 4 ? "good" : r >= 3 ? "ok" : "low";
}

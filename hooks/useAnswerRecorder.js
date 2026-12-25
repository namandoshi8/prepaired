"use client";

// Speak-to-answer for the live interview: live transcription of the user's
// answer (no audio is recorded or uploaded by the app) and saving the text.

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { saveAnswer } from "@/app/actions/interviews";
import { useSpeechRecognition } from "./useSpeechRecognition";

export function useAnswerRecorder({ mockId, questionIndex }) {
  const speech = useSpeechRecognition();
  const { stop, reset } = speech;
  const [saving, setSaving] = useState(false);
  const [lastResult, setLastResult] = useState(null);

  // new question -> stop listening, start a fresh answer, clear the last rating
  useEffect(() => {
    stop();
    reset();
    setLastResult(null);
  }, [questionIndex, stop, reset]);

  const toggle = () => (speech.listening ? speech.stop() : speech.start());
  const transcript = [speech.finalText, speech.interim].filter(Boolean).join(" ");

  async function save() {
    if (speech.listening) speech.stop();
    if (!transcript.trim()) {
      toast("Press speak and answer the question first.");
      return;
    }
    setSaving(true);
    try {
      const res = await saveAnswer({ mockId, questionIndex, userAnswer: transcript });
      toast("Answer saved");
      setLastResult(res);
      speech.reset();
    } catch (err) {
      console.error(err);
      toast("Could not save your answer. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return {
    transcript,
    isRecording: speech.listening,
    toggle,
    save,
    saving,
    error: speech.error, // readable message when transcription can't run
    unsupported: !!speech.error,
    lastResult,
  };
}

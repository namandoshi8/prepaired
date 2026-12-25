"use client";

// Live speech-to-text using the browser's Web Speech API.
// Replaces react-hook-speech-to-text, which ignored recognition errors: in
// browsers without a speech service (Vivaldi, Brave, Arc, Opera...) the mic
// button switched on and straight back off with no explanation.
//
// - keeps listening through pauses until the user presses stop
// - adds each finished phrase to the transcript (instead of replacing it)
// - reports a readable error when recognition can't run

import { useCallback, useEffect, useRef, useState } from "react";

const UNSUPPORTED = "This browser doesn't support live transcription. Use Google Chrome, Microsoft Edge or Safari.";

const MESSAGES = {
  network:
    "This browser can't reach a speech-to-text service, so live transcription won't work here. Use Google Chrome, Microsoft Edge or Safari.",
  "not-allowed": "Microphone access is blocked. Allow it from the icon in the address bar, then reload the page.",
  "service-not-allowed":
    "Speech recognition is turned off in this browser. In Safari, turn on Siri or Dictation in System Settings, then reload.",
  "audio-capture": "No microphone was found, or another app is using it.",
  "language-not-supported": "Speech recognition doesn't support this language.",
};

export function useSpeechRecognition({ lang = "en-US" } = {}) {
  const [listening, setListening] = useState(false);
  const [finalText, setFinalText] = useState("");
  const [interim, setInterim] = useState("");
  const [error, setError] = useState(null);
  const recRef = useRef(null);
  const wantRef = useRef(false); // the user wants to keep listening
  const failedRef = useRef(false); // a real error happened: don't restart

  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      setError(UNSUPPORTED);
      return;
    }
    const rec = new SR();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = lang;

    rec.onstart = () => setListening(true);
    rec.onresult = (e) => {
      let done = "";
      let partial = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) done += r[0].transcript;
        else partial += r[0].transcript;
      }
      if (done.trim()) setFinalText((t) => (t ? `${t} ${done.trim()}` : done.trim()));
      setInterim(partial);
    };
    rec.onerror = (e) => {
      // silence or our own abort: not a failure, onend restarts if needed
      if (e.error === "no-speech" || e.error === "aborted") return;
      failedRef.current = true;
      wantRef.current = false;
      setError(MESSAGES[e.error] || `Speech recognition stopped (${e.error}).`);
    };
    rec.onend = () => {
      setInterim("");
      // browsers end the session after a pause: carry on until the user stops
      if (wantRef.current && !failedRef.current) {
        try {
          rec.start();
          return;
        } catch {}
      }
      wantRef.current = false;
      setListening(false);
    };
    recRef.current = rec;

    return () => {
      wantRef.current = false;
      rec.onstart = rec.onresult = rec.onerror = rec.onend = null;
      try {
        rec.abort();
      } catch {}
      recRef.current = null;
    };
  }, [lang]);

  const start = useCallback(() => {
    const rec = recRef.current;
    if (!rec) return;
    setError(null);
    failedRef.current = false;
    wantRef.current = true;
    try {
      rec.start();
    } catch {
      // already running
    }
  }, []);

  const stop = useCallback(() => {
    wantRef.current = false;
    recRef.current?.stop();
  }, []);

  const reset = useCallback(() => {
    setFinalText("");
    setInterim("");
  }, []);

  return { listening, finalText, interim, error, start, stop, reset };
}

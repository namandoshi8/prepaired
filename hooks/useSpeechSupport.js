"use client";

// Can this browser transcribe speech live (Web Speech API)?
//
// Some browsers have the API but no speech service behind it (Brave, Vivaldi,
// Opera, Arc...). Several of them report themselves as Chrome, so the browser
// name alone isn't reliable: when `probe` is true (the mic is already allowed)
// we start recognition for a moment and see whether the service answers.
// Nothing is kept: the probe is aborted right away.

import { useEffect, useState } from "react";

export const SUPPORTED_BROWSERS = "Google Chrome, Microsoft Edge or Safari";
export const UNSUPPORTED_BROWSERS = "Firefox, Brave, Vivaldi, Opera and Arc";

function browserName() {
  const ua = navigator.userAgent;
  const brands = navigator.userAgentData?.brands?.map((b) => b.brand) ?? [];
  const has = (b) => brands.some((x) => x.includes(b));
  if (/Firefox\/|FxiOS/.test(ua)) return "Firefox";
  if (navigator.brave) return "Brave";
  if (has("Opera") || /OPR\//.test(ua)) return "Opera";
  if (/Vivaldi/.test(ua)) return "Vivaldi";
  if (has("Microsoft Edge") || /Edg\//.test(ua)) return "Microsoft Edge";
  if (has("Google Chrome")) return "Google Chrome";
  if (/Safari\//.test(ua) && !/Chrome|Chromium|CriOS/.test(ua)) return "Safari";
  return null;
}

function staticCheck() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const name = browserName();
  if (!SR) return { status: "unsupported", name, reason: "no-api" };
  if (["Brave", "Opera", "Vivaldi"].includes(name)) return { status: "unsupported", name, reason: "network" };
  const brands = navigator.userAgentData?.brands ?? [];
  // Chromium-based but neither Chrome nor Edge: no Google/Microsoft speech service
  if (brands.length && !name) return { status: "unsupported", name, reason: "network" };
  return { status: "likely", name, reason: null };
}

/**
 * status: "checking" | "supported" | "likely" | "unsupported"
 * reason: why it's unsupported ("no-api" | "network" | "service-not-allowed")
 */
export function useSpeechSupport({ probe = false } = {}) {
  const [state, setState] = useState({ status: "checking", name: null, reason: null });

  useEffect(() => {
    const first = staticCheck();
    setState(first);
    if (!probe || first.status === "unsupported") return;

    setState({ ...first, status: "checking" });
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new SR();
    rec.lang = "en-US";
    let done = false;
    const finish = (status, reason = null) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      rec.onerror = rec.onend = null;
      try {
        rec.abort();
      } catch {}
      // a failed live check means the name can't be trusted (Vivaldi, Arc... say "Chrome")
      setState({ status, name: status === "unsupported" ? null : first.name, reason, live: true });
    };
    rec.onerror = (e) => {
      if (e.error === "network" || e.error === "service-not-allowed" || e.error === "language-not-supported") finish("unsupported", e.error);
      else if (e.error !== "no-speech" && e.error !== "aborted") finish("likely"); // mic problem: reported elsewhere
    };
    rec.onend = () => finish("supported");
    // no error after a moment: the speech service is there
    const timer = setTimeout(() => finish("supported"), 2500);
    try {
      rec.start();
    } catch {
      finish("likely");
    }
    return () => finish(first.status);
  }, [probe]);

  return state;
}

export function unsupportedMessage({ name, reason, live }) {
  if (reason === "service-not-allowed")
    return "Speech recognition is turned off in this browser. In Safari, turn on Siri or Dictation in System Settings, then reload.";
  if (live)
    return `This browser couldn't connect to a speech-to-text service, so you won't be able to answer by voice. Open this page in ${SUPPORTED_BROWSERS}, or check your internet connection.`;
  const who = name ? `${name} doesn't` : "This browser doesn't";
  return `${who} support live transcription, so you won't be able to answer by voice. Open this page in ${SUPPORTED_BROWSERS}.`;
}

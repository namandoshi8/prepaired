"use client";

// Microphone + camera permission state for the interview call.
// Each permission is requested on its own (mic first, then camera) and the
// test stream is stopped right away: nothing is recorded here.
//
// state per device: "checking" | "prompt" | "requesting" | "granted" | "denied" | "missing" | "unsupported"

import { useCallback, useEffect, useState } from "react";

const CONSENT_KEY = "prepaired:call-consent";

function errorState(err) {
  if (err?.name === "NotFoundError" || err?.name === "OverconstrainedError") return "missing";
  return "denied";
}

export function hasCallConsent() {
  try {
    return sessionStorage.getItem(CONSENT_KEY) === "1";
  } catch {
    return false;
  }
}

export function saveCallConsent() {
  try {
    sessionStorage.setItem(CONSENT_KEY, "1");
  } catch {}
}

export function useMediaPermissions() {
  const [mic, setMic] = useState("checking");
  const [cam, setCam] = useState("checking");

  useEffect(() => {
    if (!navigator.mediaDevices?.getUserMedia) {
      setMic("unsupported");
      setCam("unsupported");
      return;
    }
    const subs = [];
    const watch = async (name, set) => {
      try {
        const status = await navigator.permissions.query({ name });
        set(status.state);
        status.onchange = () => set(status.state);
        subs.push(status);
      } catch {
        set("prompt"); // browser can't report it: just ask when needed
      }
    };
    watch("microphone", setMic);
    watch("camera", setCam);
    return () => subs.forEach((s) => (s.onchange = null));
  }, []);

  const request = useCallback(async (constraints, set) => {
    set("requesting");
    try {
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      stream.getTracks().forEach((t) => t.stop());
      set("granted");
      return true;
    } catch (err) {
      set(errorState(err));
      return false;
    }
  }, []);

  const requestMic = useCallback(() => request({ audio: true }, setMic), [request]);
  const requestCam = useCallback(() => request({ video: true }, setCam), [request]);

  return { mic, cam, requestMic, requestCam };
}

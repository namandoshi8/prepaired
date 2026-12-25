"use client";

// Shown when joining an interview call: asks for the microphone first, then the
// camera, and explains what happens to the user's audio and video.
// Each design passes a `theme` (class names) so the dialog matches its look.

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AlertTriangle, Check, Globe, Loader2, Lock, Mic, ShieldCheck, Video, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { hasCallConsent, saveCallConsent, useMediaPermissions } from "@/hooks/useMediaPermissions";
import { SUPPORTED_BROWSERS, UNSUPPORTED_BROWSERS, unsupportedMessage, useSpeechSupport } from "@/hooks/useSpeechSupport";

export const SITE_THEME = {
  root: "",
  overlay: "bg-background/80 text-foreground",
  panel: "rounded-3xl border border-foreground/10 bg-background shadow-2xl",
  title: "font-display text-2xl font-bold tracking-tight",
  muted: "text-muted-foreground",
  step: "rounded-2xl border border-foreground/10 bg-foreground/[0.03]",
  stepIdle: "opacity-50",
  icon: "bg-brand/10 text-brand",
  ok: "text-success",
  bad: "text-destructive",
  privacy: "rounded-2xl border border-success/25 bg-success/[0.06]",
  warn: "rounded-2xl border border-warning/40 bg-warning/10",
  warnIcon: "text-warning",
  privacyIcon: "text-success",
  primary: "rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90",
  secondary: "rounded-full border border-foreground/15 px-4 py-2 text-sm font-medium hover:bg-foreground/5",
  link: "text-sm text-muted-foreground underline-offset-4 hover:underline",
};

const PRIVACY = [
  "We do not record your interview.",
  "We never keep your video or audio. Your camera is shown only to you and never leaves your device.",
  "Your speech is transcribed to text live as you talk. Only the text of answers you choose to save is kept, to rate them and build your report.",
];

function StatusLabel({ state, t }) {
  if (state === "granted") return <span className={cn("flex items-center gap-1 text-xs font-semibold", t.ok)}><Check className="size-4" /> Allowed</span>;
  if (state === "denied") return <span className={cn("text-xs font-semibold", t.bad)}>Blocked</span>;
  if (state === "missing") return <span className={cn("text-xs font-semibold", t.bad)}>Not found</span>;
  if (state === "unsupported") return <span className={cn("text-xs font-semibold", t.bad)}>Unavailable</span>;
  return null;
}

function Step({ n, Icon, title, hint, state, active, onAllow, label, t }) {
  const busy = state === "requesting";
  const done = state === "granted";
  const canAsk = active && !done && state !== "unsupported";
  return (
    <li className={cn("flex flex-wrap items-center gap-x-4 gap-y-3 p-4 transition-opacity", t.step, !active && !done && t.stepIdle)}>
      <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-full", t.icon)}><Icon className="size-5" /></span>
      <div className="min-w-0 flex-1 basis-48">
        <p className="font-semibold"><span className={t.muted}>{n}.</span> {title}</p>
        <p className={cn("text-sm", t.muted)}>{hint}</p>
      </div>
      {canAsk && state !== "denied" && state !== "missing" ? (
        <button type="button" onClick={onAllow} disabled={busy} className={cn("flex shrink-0 items-center justify-center gap-2 disabled:opacity-60 max-sm:w-full", t.secondary)}>
          {busy && <Loader2 className="size-4 animate-spin" />} {label}
        </button>
      ) : (
        <StatusLabel state={state} t={t} />
      )}
    </li>
  );
}

/**
 * @param theme      class names (see SITE_THEME)
 * @param onReady    called with { cam: boolean } once the user joins
 * @param onClose    optional: shows a close button (used outside the call)
 * @param backHref   optional: "Leave" link when the user won't allow the mic
 * @param autoSkip   join straight away if the user already agreed this session
 * @param joinLabel  text of the final button
 */
export default function CallPermissionDialog({ theme = SITE_THEME, onReady, onClose, backHref, autoSkip = false, joinLabel = "Join interview" }) {
  const t = { ...SITE_THEME, ...theme };
  const { mic, cam, requestMic, requestCam } = useMediaPermissions();
  const [mounted, setMounted] = useState(false);
  const [consented] = useState(() => autoSkip && typeof window !== "undefined" && hasCallConsent());
  const firstButton = useRef(null);
  // once the mic is allowed, check for real that this browser can transcribe
  const support = useSpeechSupport({ probe: mic === "granted" });

  useEffect(() => setMounted(true), []);

  const checking = mic === "checking" || cam === "checking";
  const micOk = mic === "granted";
  const camOk = cam === "granted";

  // already agreed this session and the mic is still allowed: skip the dialog
  useEffect(() => {
    if (consented && !checking && micOk) onReady?.({ cam: camOk });
  }, [consented, checking, micOk, camOk, onReady]);

  useEffect(() => {
    if (mounted && !checking) firstButton.current?.focus();
  }, [mounted, checking]);

  function join() {
    saveCallConsent();
    onReady?.({ cam: camOk });
  }

  if (!mounted || checking || (consented && micOk)) return null;

  const blocked = mic === "denied" || cam === "denied";

  return createPortal(
    <div className={cn("fixed inset-0 z-[200] flex items-end justify-center overflow-y-auto p-3 backdrop-blur-md sm:items-center", t.root, t.overlay)}>
      <div role="dialog" aria-modal="true" aria-labelledby="call-perm-title" className={cn("relative my-auto w-full max-w-lg p-6 sm:p-8", t.panel)}>
        {onClose && (
          <button type="button" onClick={onClose} aria-label="Close" className={cn("absolute right-4 top-4 rounded-full p-2", t.muted)}>
            <X className="size-4" />
          </button>
        )}

        <h2 id="call-perm-title" className={t.title}>Before your interview starts</h2>
        <p className={cn("mt-1.5 text-sm", t.muted)}>Your interviewer needs two permissions. Your browser will ask for them one at a time.</p>

        {support.status === "unsupported" && (
          <div role="alert" className={cn("mt-5 flex items-start gap-3 p-4 text-sm", t.warn)}>
            <AlertTriangle className={cn("mt-0.5 size-5 shrink-0", t.warnIcon)} />
            <div>
              <p className="font-semibold">Voice answers won&apos;t work in this browser</p>
              <p className="mt-1">{unsupportedMessage(support)}</p>
            </div>
          </div>
        )}

        <ol className="mt-6 space-y-3">
          <Step n={1} Icon={Mic} title="Microphone" hint="Required, so you can answer out loud." state={mic} active label="Allow microphone" onAllow={requestMic} t={t} />
          <Step n={2} Icon={Video} title="Camera" hint="Optional. Your video is only shown to you." state={cam} active={micOk} label="Allow camera" onAllow={requestCam} t={t} />
        </ol>

        {mic === "unsupported" && (
          <p className={cn("mt-4 text-sm", t.bad)}>This browser can&apos;t use a microphone here. Open the site over HTTPS in Chrome or Edge.</p>
        )}
        {mic === "missing" && <p className={cn("mt-4 text-sm", t.bad)}>No microphone was found. Connect one and reload the page.</p>}
        {blocked && (
          <p className={cn("mt-4 flex items-start gap-2 text-sm", t.muted)}>
            <Lock className="mt-0.5 size-4 shrink-0" />
            <span>{mic === "denied" ? "The microphone is blocked." : "The camera is blocked."} To change this, click the lock icon in the address bar, allow it, then reload the page.</span>
          </p>
        )}

        <p className={cn("mt-4 flex items-start gap-2 text-xs", t.muted)}>
          <Globe className="mt-px size-3.5 shrink-0" />
          <span>
            Works in {SUPPORTED_BROWSERS}. Not supported: {UNSUPPORTED_BROWSERS}.
            {micOk && support.status === "checking" ? " Checking your browser…" : support.status === "supported" ? " Your browser is supported." : ""}
          </span>
        </p>

        <div className={cn("mt-4 p-4", t.privacy)}>
          <p className="flex items-center gap-2 text-sm font-semibold"><ShieldCheck className={cn("size-4", t.privacyIcon)} /> Your privacy</p>
          <ul className="mt-2 space-y-1.5 text-sm">
            {PRIVACY.map((line) => (
              <li key={line} className="flex gap-2"><span className={t.privacyIcon}>•</span><span>{line}</span></li>
            ))}
          </ul>
          <p className={cn("mt-3 text-xs", t.muted)}>
            Live transcription uses your browser&apos;s built-in speech recognition. In Chrome, Google processes the audio to turn it into text.
          </p>
        </div>

        <div className="mt-6 flex flex-col-reverse items-center gap-3 sm:flex-row sm:justify-end">
          {backHref && !micOk && <a href={backHref} className={t.link}>Leave</a>}
          <button ref={firstButton} type="button" onClick={micOk ? join : requestMic} disabled={mic === "requesting" || cam === "requesting" || (!micOk && mic !== "prompt")} className={cn("w-full disabled:opacity-50 sm:w-auto", t.primary)}>
            {!micOk ? "Allow microphone" : camOk ? joinLabel : `${joinLabel} without camera`}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

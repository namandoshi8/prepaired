"use client";

import { useState } from "react";
import Webcam from "react-webcam";
import { AlertTriangle, Loader2, Mic, Save, Square, VideoOff } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";
import { useAnswerRecorder } from "@/hooks/useAnswerRecorder";
import CallPermissionDialog from "./CallPermissionDialog";

const NOTES = [
  "Press Speak to start answering. When you're done, press Save answer, or the answer won't be saved.",
  "Don't refresh or leave the page while you're speaking.",
  "Don't press Next rapidly, as it may end the interview.",
];

function AnswerSection({ questions, activeQuestion, interiewId }) {
  const rec = useAnswerRecorder({ mockId: interiewId, questionIndex: activeQuestion });
  const { transcript, isRecording, saving, error } = rec;
  const toggleRecording = rec.toggle;
  const submitAnswer = rec.save;
  const [call, setCall] = useState(null); // { cam } once the user has joined

  return (
    <div className="flex animate-fade-up flex-col gap-4" style={{ animationDelay: "200ms" }}>
      {!call && <CallPermissionDialog onReady={setCall} backHref="/dashboard" autoSkip />}
      {/* camera */}
      <div
        className={cn(
          "glass relative aspect-video overflow-hidden p-0 transition-shadow duration-500",
          isRecording && "shadow-[0_0_0_1px_hsl(var(--alert)/0.6),0_0_50px_-10px_hsl(var(--alert)/0.7)]"
        )}
      >
        {call?.cam ? (
          <Webcam mirrored audio={false} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground/50"><VideoOff className="size-10" /></div>
        )}
        {["left-3 top-3 border-l-2 border-t-2", "right-3 top-3 border-r-2 border-t-2", "bottom-3 left-3 border-b-2 border-l-2", "bottom-3 right-3 border-b-2 border-r-2"].map((c) => (
          <span key={c} className={cn("absolute size-6 transition-colors", c, isRecording ? "border-alert" : "border-brand/70")} />
        ))}
        {isRecording && (
          <span className="absolute left-1/2 top-3 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/60 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-alert backdrop-blur">
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-pulse-ring rounded-full bg-alert" />
              <span className="relative size-2 rounded-full bg-alert" />
            </span>
            Live
          </span>
        )}
      </div>

      {/* live transcript */}
      <div className="glass min-h-[88px] p-4">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Your answer</p>
          {isRecording && (
            <span className="flex h-4 items-center gap-[3px]">
              {Array.from({ length: 5 }).map((_, i) => (
                <span
                  key={i}
                  className="h-full w-[3px] origin-center animate-wave rounded-full bg-alert"
                  style={{ animationDelay: `${i * 120}ms` }}
                />
              ))}
            </span>
          )}
        </div>
        <p className={cn("mt-2 text-sm", transcript ? "text-foreground" : "text-muted-foreground/60")}>
          {transcript || "Your words will appear here as you speak..."}
        </p>
      </div>

      {error && (
        <p className="flex items-center gap-2 rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
          <AlertTriangle className="size-4 shrink-0" />
          {error}
        </p>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Button
          variant="outline"
          onClick={toggleRecording}
          disabled={saving}
          className={cn(isRecording && "border-alert/60 text-alert hover:border-alert hover:text-alert")}
        >
          {isRecording ? (
            <>
              <Square className="fill-current" /> Stop
            </>
          ) : (
            <>
              <Mic /> Speak
            </>
          )}
        </Button>
        <Button onClick={submitAnswer} disabled={saving || !questions?.length}>
          {saving ? (
            <>
              <Loader2 className="animate-spin" /> Getting feedback...
            </>
          ) : (
            <>
              <Save /> Save answer
            </>
          )}
        </Button>
      </div>

      <div className="rounded-xl border border-alert/20 bg-alert/[0.05] p-4 text-sm">
        <h2 className="flex items-center gap-2 font-semibold text-alert">
          <AlertTriangle className="size-4" /> Before you answer
        </h2>
        <ul className="mt-2 space-y-1.5 text-muted-foreground">
          {NOTES.map((n) => (
            <li key={n} className="flex gap-2">
              <span className="text-alert">›</span>
              {n}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default AnswerSection;

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Webcam from "react-webcam";
import { AlertTriangle, ChevronLeft, ChevronRight, Loader2, Mic, MicOff, PhoneOff, Save, VideoOff } from "lucide-react";
import CallPermissionDialog from "@/components/CallPermissionDialog";
import { useInterview } from "@/hooks/useInterview";
import { useAnswerRecorder } from "@/hooks/useAnswerRecorder";
import { cn } from "@/lib/utils";
import { Bars, Orb, Panel, permissionTheme, Score, Shell } from "./ui";

function useTyped(text, speed = 22) {
  const [out, setOut] = useState("");
  useEffect(() => {
    setOut("");
    if (!text) return;
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setOut(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);
  return out;
}

function Timer() {
  const [s, setS] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setS((n) => n + 1), 1000);
    return () => clearInterval(id);
  }, []);
  return <>{String(Math.floor(s / 60)).padStart(2, "0")}:{String(s % 60).padStart(2, "0")}</>;
}

export default function Live({ base }) {
  const { interviewId } = useParams();
  const { interview, questions } = useInterview(interviewId);
  const [active, setActive] = useState(0);
  const [call, setCall] = useState(null); // { cam } once the user has joined
  const rec = useAnswerRecorder({ mockId: interviewId, questionIndex: active });
  const caption = useTyped(questions[active]?.question);
  const total = questions.length;

  return (
    <Shell base={base} wide>
      {!call && <CallPermissionDialog theme={permissionTheme} onReady={setCall} backHref={`${base}/dashboard`} autoSkip />}
      <Panel className="mt-2 animate-fade-up overflow-hidden">
        {/* top bar */}
        <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] px-4 py-3 text-xs sm:px-6">
          <span className="truncate text-white/70">Mock interview · {interview?.jobPosition ?? "..."}</span>
          <span className="flex shrink-0 items-center gap-2 rounded-full bg-[#ff5a5f]/15 px-2.5 py-1 font-mono text-[#ff8a8d]">
            <span className="size-1.5 animate-pulse rounded-full bg-[#ff5a5f]" /> LIVE {call ? <Timer /> : "00:00"}
          </span>
        </div>

        <div className="grid lg:grid-cols-[1.4fr_1fr]">
          {/* stage */}
          <div className="relative flex min-h-[380px] flex-col items-center justify-center gap-4 bg-[radial-gradient(ellipse_at_center,#1a2233,transparent_70%)] px-5 pb-40 pt-10 lg:pb-10">
            <Orb speaking={!rec.isRecording} />
            <p className="flex items-center gap-2 text-sm text-white/80">
              prepAIred Interviewer {rec.isRecording ? <span className="text-white/40">· listening</span> : <Bars />}
            </p>
            <div className={cn("absolute bottom-4 right-4 aspect-video w-40 overflow-hidden rounded-2xl border bg-black sm:w-52", rec.isRecording ? "border-[#ff5a5f] shadow-[0_0_30px_-6px_#ff5a5f]" : "border-white/10")}>
              {call?.cam ? <Webcam mirrored audio={false} className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center text-white/30"><VideoOff className="size-6" /></div>}
              <span className="absolute bottom-1.5 left-1.5 flex items-center gap-1 rounded-md bg-black/60 px-1.5 py-0.5 text-[10px]">
                {rec.isRecording ? <Mic className="size-3 text-[#3ddc97]" /> : <MicOff className="size-3 text-white/50" />} You
              </span>
            </div>
          </div>

          {/* side: question + transcript */}
          <div className="flex flex-col border-t border-white/[0.06] lg:border-l lg:border-t-0">
            <div className="flex flex-wrap gap-2 p-5">
              {(total ? questions : Array.from({ length: 5 })).map((_, i) => (
                <button
                  key={i}
                  disabled={!total}
                  onClick={() => setActive(i)}
                  className={cn("rounded-full px-3.5 py-1.5 font-mono text-xs transition", active === i ? "bg-[#5cc8f0] font-bold text-[#06121a]" : "bg-white/5 text-white/60 hover:text-white")}
                >
                  Q{i + 1}
                </button>
              ))}
            </div>
            <div className="border-t border-white/[0.06] bg-black/20 p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5cc8f0]">Question {active + 1} of {total || 5}</p>
              <p className="mt-2 min-h-[4.5rem] text-lg leading-snug">
                {caption}
                {caption.length < (questions[active]?.question?.length ?? 1) && <span className="ml-0.5 inline-block h-5 w-[2px] translate-y-1 animate-blink bg-[#5cc8f0]" />}
              </p>
            </div>
            <div className="flex-1 border-t border-white/[0.06] p-5">
              <p className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                Live captions · you {rec.isRecording && <Bars n={4} color="bg-[#ff5a5f]" />}
              </p>
              <p className={cn("mt-2 min-h-[4rem] text-sm", rec.transcript ? "text-white/90" : "text-white/30")}>
                {rec.transcript || "Press the mic and answer out loud..."}
              </p>
              {rec.lastResult && (
                <div className="mt-3 animate-in fade-in slide-in-from-bottom-2 rounded-2xl bg-[#5cc8f0]/[0.08] p-3 text-sm">
                  <div className="flex items-center justify-between"><span className="text-xs text-[#5cc8f0]">Interviewer&apos;s note</span><Score value={rec.lastResult.rating} /></div>
                  <p className="mt-1.5 text-white/75">{rec.lastResult.feedback}</p>
                </div>
              )}
              {rec.unsupported && (
                <p className="mt-3 flex items-start gap-2 text-xs text-[#ff8a8d]"><AlertTriangle className="size-4 shrink-0" /> {rec.error}</p>
              )}
            </div>
          </div>
        </div>

        {/* controls */}
        <div className="flex flex-wrap items-center justify-center gap-3 border-t border-white/[0.06] px-4 py-4">
          <button onClick={() => setActive((a) => Math.max(0, a - 1))} disabled={active === 0} className="flex size-11 items-center justify-center rounded-full bg-white/[0.06] text-white/80 disabled:opacity-30" aria-label="Previous question">
            <ChevronLeft className="size-5" />
          </button>
          <button
            onClick={rec.toggle}
            disabled={rec.saving}
            className={cn("flex h-12 items-center gap-2 rounded-full px-5 text-sm font-semibold transition", rec.isRecording ? "bg-[#ff5a5f] text-white" : "bg-white/[0.08] text-white hover:bg-white/[0.12]")}
          >
            {rec.isRecording ? <><MicOff className="size-5" /> Stop</> : <><Mic className="size-5" /> Answer</>}
          </button>
          <button onClick={rec.save} disabled={rec.saving || !total} className="flex h-12 items-center gap-2 rounded-full bg-[#5cc8f0] px-5 text-sm font-semibold text-[#06121a] disabled:opacity-50">
            {rec.saving ? <><Loader2 className="size-5 animate-spin" /> Reviewing...</> : <><Save className="size-5" /> Save answer</>}
          </button>
          <button onClick={() => setActive((a) => Math.min(total - 1, a + 1))} disabled={active >= total - 1} className="flex size-11 items-center justify-center rounded-full bg-white/[0.06] text-white/80 disabled:opacity-30" aria-label="Next question">
            <ChevronRight className="size-5" />
          </button>
          <Link href={`${base}/dashboard/interview/${interviewId}/feedback`} className="flex h-12 items-center gap-2 rounded-full bg-[#ff5a5f] px-5 text-sm font-semibold text-white">
            <PhoneOff className="size-5" /> End call
          </Link>
        </div>
      </Panel>
      <p className="mt-4 text-center text-xs text-white/40">Answer each question, then press <span className="text-white/70">Save answer</span>. Your interviewer reviews it instantly.</p>
    </Shell>
  );
}

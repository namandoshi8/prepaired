"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Webcam from "react-webcam";
import { Loader2 } from "lucide-react";
import CallPermissionDialog from "@/components/CallPermissionDialog";
import { useInterview } from "@/hooks/useInterview";
import { useAnswerRecorder } from "@/hooks/useAnswerRecorder";
import { C, Cmd, Panel, permissionTheme, Rating, Shell } from "./ui";

function Clock() {
  const [s, setS] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setS((n) => n + 1), 1000);
    return () => clearInterval(id);
  }, []);
  return <>T+{String(Math.floor(s / 60)).padStart(2, "0")}:{String(s % 60).padStart(2, "0")}</>;
}

export default function Live({ base }) {
  const { interviewId } = useParams();
  const { interview, questions } = useInterview(interviewId);
  const [active, setActive] = useState(0);
  const [call, setCall] = useState(null); // { cam } once the user has joined
  const rec = useAnswerRecorder({ mockId: interviewId, questionIndex: active });
  const total = questions.length;

  return (
    <Shell base={base} status={rec.isRecording ? "● LISTENING · TRANSCRIBING LIVE" : "SIMULATION LIVE"}>
      {!call && <CallPermissionDialog theme={permissionTheme} onReady={setCall} backHref={`${base}/dashboard`} autoSkip joinLabel="Launch" />}
      <div className="flex animate-fade-up flex-wrap items-center justify-between gap-3 pt-2 text-xs uppercase tracking-[0.2em]" style={{ color: C.dim }}>
        <span>mission: <span className="text-white">{interview?.jobPosition ?? "…"}</span></span>
        <span style={{ color: C.red }}>{call ? <Clock /> : "T+00:00"}</span>
      </div>

      {/* question track */}
      <div className="mt-4 grid animate-fade-up grid-cols-5 gap-1">
        {(total ? questions : Array.from({ length: 5 })).map((_, i) => (
          <button key={i} disabled={!total} onClick={() => setActive(i)} className="group text-left">
            <span className="block h-1 transition-all" style={{ background: i === active ? C.line : i < active ? `${C.line}66` : `${C.line}1a`, boxShadow: i === active ? `0 0 12px ${C.line}` : "none" }} />
            <span className="mt-1.5 block text-[10px] tracking-[0.2em]" style={{ color: i === active ? C.line : C.dim }}>Q{String(i + 1).padStart(2, "0")}</span>
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-3 lg:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col gap-3">
          <Panel label={`incoming · question ${String(active + 1).padStart(2, "0")}/${String(total || 5).padStart(2, "0")}`} className="animate-fade-up">
            <p key={active} className="min-h-[5.5rem] animate-in fade-in text-lg leading-snug text-white sm:text-xl">
              {questions[active]?.question ?? "receiving…"}
            </p>
          </Panel>
          <Panel label="answer_stream" right={rec.isRecording ? <span style={{ color: C.red }}>● live</span> : <span>idle</span>} className="flex-1 animate-fade-up [animation-delay:100ms]">
            <p className="min-h-[6rem] text-sm leading-relaxed" style={{ color: rec.transcript ? "#d7eef4" : "#5b7178" }}>
              {rec.transcript ? <>{">"} {rec.transcript}</> : "> awaiting voice input. press SPEAK and answer out loud."}
              {rec.isRecording && <span className="animate-blink" style={{ color: C.line }}>▊</span>}
            </p>
            {rec.unsupported && <p className="mt-2 text-xs" style={{ color: C.red }}>✗ {rec.error}</p>}
            {rec.lastResult && (
              <div className="mt-4 animate-in fade-in border-t pt-4" style={{ borderColor: `${C.line}22` }}>
                <p className="flex items-center gap-3 text-xs uppercase tracking-[0.2em]" style={{ color: C.amber }}>★ feedback_core <Rating value={rec.lastResult.rating} /></p>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: C.dim }}>{rec.lastResult.feedback}</p>
              </div>
            )}
          </Panel>
        </div>

        <div className="flex flex-col gap-3">
          <Panel label="camera_feed" right={<span style={{ color: call?.cam ? C.green : C.dim }}>● {call?.cam ? "live" : "off"}</span>} bracket={rec.isRecording ? C.red : C.line} className="animate-fade-up [animation-delay:150ms]">
            <div className="relative aspect-video overflow-hidden bg-black">
              {call?.cam ? <Webcam mirrored audio={false} className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center text-xs uppercase tracking-[0.2em]" style={{ color: C.dim }}>camera offline</div>}
              {rec.isRecording && <span className="absolute left-2 top-2 px-1.5 py-0.5 text-[10px] font-bold" style={{ background: C.red, color: "#000" }}>LIVE</span>}
            </div>
            <div className="mt-3 flex h-8 items-center gap-[3px]">
              {Array.from({ length: 40 }).map((_, i) => (
                <span key={i} className={`h-full flex-1 origin-center rounded-sm ${rec.isRecording ? "animate-wave" : ""}`} style={{ background: rec.isRecording ? C.red : `${C.line}33`, transform: rec.isRecording ? undefined : "scaleY(0.15)", animationDelay: `${(i * 73) % 1100}ms` }} />
              ))}
            </div>
          </Panel>
          <div className="grid grid-cols-2 gap-2">
            <Cmd tone={rec.isRecording ? "red" : "line"} solid={rec.isRecording} onClick={rec.toggle} disabled={rec.saving} className="py-3.5">
              {rec.isRecording ? "■ Stop" : "● Speak"}
            </Cmd>
            <Cmd onClick={rec.save} disabled={rec.saving || !total} className="py-3.5">
              {rec.saving ? <><Loader2 className="animate-spin" /> Rating…</> : "Transmit"}
            </Cmd>
            <Cmd solid={false} onClick={() => setActive((a) => Math.max(0, a - 1))} disabled={active === 0}>{"<"} Prev</Cmd>
            {active < total - 1 ? (
              <Cmd solid={false} onClick={() => setActive((a) => a + 1)}>Next {">"}</Cmd>
            ) : (
              <Cmd as={Link} tone="amber" href={`${base}/dashboard/interview/${interviewId}/feedback`}>End mission</Cmd>
            )}
          </div>
        </div>
      </div>
    </Shell>
  );
}

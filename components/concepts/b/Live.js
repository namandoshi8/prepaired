"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Webcam from "react-webcam";
import { ArrowLeft, ArrowRight, Camera, Loader2, Mic, Square } from "lucide-react";
import CallPermissionDialog from "@/components/CallPermissionDialog";
import { useInterview } from "@/hooks/useInterview";
import { useAnswerRecorder } from "@/hooks/useAnswerRecorder";
import { cn } from "@/lib/utils";
import { Grade, InkButton, Kicker, LineButton, Paper, permissionTheme, ROMAN, serif, Shell } from "./ui";

export default function Live({ base }) {
  const { interviewId } = useParams();
  const { interview, questions } = useInterview(interviewId);
  const [active, setActive] = useState(0);
  const [call, setCall] = useState(null); // { cam } once the user has joined
  const rec = useAnswerRecorder({ mockId: interviewId, questionIndex: active });
  const total = questions.length;
  const q = questions[active]?.question;

  return (
    <Shell base={base}>
      {!call && <CallPermissionDialog theme={permissionTheme} onReady={setCall} backHref={`${base}/dashboard`} autoSkip joinLabel="Begin rehearsal" />}
      {/* progress in roman numerals */}
      <div className="flex animate-fade-up flex-wrap items-center justify-between gap-4 border-b border-[#14171c]/10 pb-5 pt-4">
        <Kicker>Rehearsal · {interview?.jobPosition ?? "…"}</Kicker>
        <div className="flex gap-1">
          {(total ? questions : Array.from({ length: 5 })).map((_, i) => (
            <button
              key={i}
              disabled={!total}
              onClick={() => setActive(i)}
              className={cn(`${serif.className} min-w-11 rounded-full px-3 py-1 text-lg transition`, active === i ? "bg-[#14171c] text-[#f7f4ee]" : "text-[#5b6270] hover:text-[#14171c]")}
            >
              {ROMAN[i]}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <section>
          <Kicker>Question {ROMAN[active]} of {ROMAN[(total || 5) - 1]}</Kicker>
          <h1 key={active} className={`${serif.className} mt-4 min-h-[8rem] animate-in fade-in slide-in-from-bottom-2 text-4xl leading-[1.1] duration-500 sm:text-5xl`}>
            {q ? <>“{q}”</> : "…"}
          </h1>

          <Paper className="mt-8 p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <Kicker>Your answer, as you speak it</Kicker>
              {rec.isRecording && <span className="flex items-center gap-2 text-sm text-[#e8694a]"><span className="size-2 animate-pulse rounded-full bg-[#e8694a]" /> listening · transcribing live</span>}
            </div>
            <p className={cn(`${serif.className} mt-4 min-h-[6rem] text-2xl leading-snug`, !rec.transcript && "italic text-[#14171c]/30")}>
              {rec.transcript || "Press speak and answer naturally…"}
            </p>
            {rec.unsupported && <p className="mt-3 text-sm text-[#c4512f]">{rec.error}</p>}
            <div className="mt-6 flex flex-wrap gap-3 border-t border-dashed border-[#14171c]/15 pt-6">
              <LineButton onClick={rec.toggle} disabled={rec.saving} className={rec.isRecording ? "border-[#e8694a] text-[#c4512f]" : ""}>
                {rec.isRecording ? <><Square className="fill-current" /> Stop</> : <><Mic /> Speak</>}
              </LineButton>
              <InkButton onClick={rec.save} disabled={rec.saving || !total}>
                {rec.saving ? <><Loader2 className="animate-spin" /> Your coach is reading...</> : "Save & get notes"}
              </InkButton>
            </div>
          </Paper>

          {rec.lastResult && (
            <div className="mt-6 animate-in fade-in slide-in-from-bottom-2 border-l-2 border-[#e8694a] pl-5">
              <div className="flex items-center gap-3">
                <p className={`${serif.className} text-2xl italic text-[#e8694a]`}>Coach&apos;s note</p>
                <Grade value={rec.lastResult.rating} />
              </div>
              <p className="mt-2 text-lg leading-relaxed">{rec.lastResult.feedback}</p>
            </div>
          )}
        </section>

        <aside className="flex flex-col gap-8">
          <div className={cn("mx-auto w-full max-w-xs -rotate-[1.5deg] bg-white p-3 pb-12 shadow-[0_30px_60px_-30px_rgb(20_23_28/0.5)] transition", rec.isRecording && "ring-2 ring-[#e8694a]")}>
            <div className="aspect-[4/5] overflow-hidden bg-[#e9e4d8]">
              {call?.cam ? <Webcam mirrored audio={false} className="h-full w-full object-cover" /> : <div className="flex h-full flex-col items-center justify-center gap-2 text-[#5b6270]"><Camera className="size-7" /><span className="text-sm">camera off</span></div>}
            </div>
            <p className={`${serif.className} mt-3 text-center text-xl italic`}>{rec.isRecording ? "speaking…" : "listening"}</p>
          </div>
          <div className="flex justify-between gap-3">
            <LineButton onClick={() => setActive((a) => Math.max(0, a - 1))} disabled={active === 0}><ArrowLeft /> Previous</LineButton>
            {active < total - 1 ? (
              <LineButton onClick={() => setActive((a) => a + 1)}>Next <ArrowRight /></LineButton>
            ) : (
              <InkButton as={Link} href={`${base}/dashboard/interview/${interviewId}/feedback`} className="bg-[#e8694a]">Finish & read debrief</InkButton>
            )}
          </div>
          <p className={`${serif.className} text-lg italic text-[#5b6270]`}>
            Tip: lead with the result, then explain how you got there.
          </p>
        </aside>
      </div>
    </Shell>
  );
}

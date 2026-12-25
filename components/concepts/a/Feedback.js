"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ChevronDown, LayoutGrid, MessageSquare, PhoneCall, Sparkles, Target } from "lucide-react";
import { useFeedback, useInterview } from "@/hooks/useInterview";
import { cn } from "@/lib/utils";
import { GhostButton, Orb, Panel, PrimaryButton, Score, Shell, Skeleton } from "./ui";

function Ring({ value }) {
  const pct = (value / 5) * 100;
  const color = value >= 4 ? "#3ddc97" : value >= 3 ? "#ffbf5a" : "#ff5a5f";
  return (
    <div className="relative flex size-36 shrink-0 items-center justify-center rounded-full" style={{ background: `conic-gradient(${color} ${pct}%, rgb(255 255 255 / 0.08) ${pct}% 100%)`, boxShadow: `0 0 60px -12px ${color}` }}>
      <div className="flex size-[124px] flex-col items-center justify-center rounded-full bg-[#12151c]">
        <span className="font-display text-4xl font-bold" style={{ color }}>{value.toFixed(1)}</span>
        <span className="font-mono text-xs text-white/40">out of 5</span>
      </div>
    </div>
  );
}

export default function Feedback({ base }) {
  const { interviewId } = useParams();
  const { interview } = useInterview(interviewId);
  const { answers, average } = useFeedback(interviewId);
  const [open, setOpen] = useState(0);

  return (
    <Shell base={base}>
      {answers === null ? (
        <Skeleton className="mt-6 h-56" />
      ) : answers.length === 0 ? (
        <Panel className="mt-6 flex flex-col items-center gap-4 px-6 py-16 text-center">
          <Orb size="md" speaking={false} />
          <h1 className="font-display text-2xl font-bold">No answers recorded on this call</h1>
          <p className="max-w-md text-white/60">Rejoin the interview and save your answers to get a debrief.</p>
          <PrimaryButton as={Link} href={`${base}/dashboard/interview/${interviewId}/start`}><PhoneCall /> Rejoin call</PrimaryButton>
        </Panel>
      ) : (
        <>
          <Panel className="mt-6 flex animate-fade-up flex-col items-center gap-8 p-8 text-center sm:flex-row sm:p-10 sm:text-left">
            <Ring value={average} />
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#5cc8f0]">Call summary · {interview?.jobPosition}</p>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">Great call. Here&apos;s your debrief.</h1>
              <p className="mt-2 text-white/60">You answered {answers.length} {answers.length === 1 ? "question" : "questions"}. Open each one for the interviewer&apos;s notes and an ideal answer.</p>
            </div>
          </Panel>

          <div className="mt-6 space-y-3">
            {answers.map((a, i) => (
              <Panel key={a.id ?? i} className="animate-fade-up overflow-hidden" style={{ animationDelay: `${100 + i * 70}ms` }}>
                <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center gap-4 p-5 text-left">
                  <span className="font-mono text-xs text-white/40">Q{i + 1}</span>
                  <span className="flex-1 font-medium">{a.question}</span>
                  <Score value={a.rating} />
                  <ChevronDown className={cn("size-5 shrink-0 text-white/40 transition-transform", open === i && "rotate-180")} />
                </button>
                {open === i && (
                  <div className="grid animate-in fade-in gap-3 border-t border-white/[0.06] p-5 md:grid-cols-3">
                    {[
                      [MessageSquare, "You said", a.userAnswer || "No answer recorded", "bg-white/[0.04]", "text-white/50"],
                      [Target, "Interviewer's note", a.feedback, "bg-[#5cc8f0]/[0.08]", "text-[#5cc8f0]"],
                      [Sparkles, "Ideal answer", a.correctAnswer, "bg-[#3ddc97]/[0.08]", "text-[#3ddc97]"],
                    ].map(([Icon, title, body, bg, tc]) => (
                      <div key={title} className={cn("rounded-2xl p-4", bg)}>
                        <p className={cn("flex items-center gap-2 text-xs font-semibold uppercase tracking-wider", tc)}><Icon className="size-4" /> {title}</p>
                        <p className="mt-2 text-sm leading-relaxed text-white/80">{body}</p>
                      </div>
                    ))}
                  </div>
                )}
              </Panel>
            ))}
          </div>
        </>
      )}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-end">
        <GhostButton as={Link} href={`${base}/dashboard/interview/${interviewId}`}><PhoneCall /> Redial this interview</GhostButton>
        <PrimaryButton as={Link} href={`${base}/dashboard`}><LayoutGrid /> Back to lobby</PrimaryButton>
      </div>
    </Shell>
  );
}

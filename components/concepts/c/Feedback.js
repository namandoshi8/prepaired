"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useFeedback, useInterview } from "@/hooks/useInterview";
import { C, Cmd, Heading, Panel, Rating, Shell } from "./ui";

export default function Feedback({ base }) {
  const { interviewId } = useParams();
  const { interview } = useInterview(interviewId);
  const { answers, average } = useFeedback(interviewId);
  const [open, setOpen] = useState(0);
  const color = average >= 4 ? C.green : average >= 3 ? C.amber : C.red;
  const status = average >= 4 ? "MISSION SUCCESS" : average >= 3 ? "MISSION COMPLETE" : "NEEDS ANOTHER RUN";

  return (
    <Shell base={base} status="DEBRIEF">
      <section className="animate-fade-up pt-4">
        <Heading kicker={`mission report · ${interview?.jobPosition ?? "…"}`}>
          {answers?.length ? <span style={{ color, textShadow: `0 0 24px ${color}88` }}>{status}</span> : "Mission report"}
        </Heading>
      </section>

      {answers === null ? (
        <p className="mt-8 text-sm" style={{ color: C.dim }}>compiling report<span className="animate-blink">_</span></p>
      ) : answers.length === 0 ? (
        <Panel label="no telemetry" className="mt-8">
          <p className="text-sm" style={{ color: C.dim }}>No answers were transmitted during this mission. Relaunch and transmit at least one answer to generate a report.</p>
          <Cmd as={Link} href={`${base}/dashboard/interview/${interviewId}/start`} className="mt-5">{">"} Relaunch simulation</Cmd>
        </Panel>
      ) : (
        <>
          <div className="mt-8 grid animate-fade-up grid-cols-2 gap-3 [animation-delay:100ms] lg:grid-cols-4">
            <Panel label="avg rating"><p className="text-4xl font-bold" style={{ color }}>{average.toFixed(1)}<span className="text-lg text-white/40">/5</span></p></Panel>
            <Panel label="answered"><p className="text-4xl font-bold" style={{ color: C.line }}>{String(answers.length).padStart(2, "0")}</p></Panel>
            <Panel label="best"><p className="text-4xl font-bold" style={{ color: C.green }}>{Math.max(...answers.map((a) => Number(a.rating) || 0))}<span className="text-lg text-white/40">/5</span></p></Panel>
            <Panel label="signal">
              <div className="flex h-10 items-end gap-1">
                {answers.map((a, i) => (
                  <span key={i} className="flex-1 transition-all" style={{ height: `${(Number(a.rating) / 5) * 100}%`, background: Number(a.rating) >= 4 ? C.green : Number(a.rating) >= 3 ? C.amber : C.red }} />
                ))}
              </div>
            </Panel>
          </div>

          <Panel label="answer_log" right={<span>click an entry to expand</span>} className="mt-3 animate-fade-up [animation-delay:200ms]">
            {answers.map((a, i) => (
              <div key={a.id ?? i} className="border-b last:border-0" style={{ borderColor: `${C.line}14` }}>
                <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center gap-4 py-4 text-left text-sm">
                  <span style={{ color: C.dim }}>Q{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1 text-white">{a.question}</span>
                  <Rating value={a.rating} />
                  <span style={{ color: C.line }}>{open === i ? "[-]" : "[+]"}</span>
                </button>
                {open === i && (
                  <div className="grid animate-in fade-in gap-3 pb-5 md:grid-cols-3">
                    {[["> your_transmission", a.userAnswer || "(no answer recorded)", C.dim], ["★ feedback_core", a.feedback, C.amber], ["✓ ideal_response", a.correctAnswer, C.green]].map(([t, body, c]) => (
                      <div key={t} className="border p-4" style={{ borderColor: `${c}33`, background: "#00000044" }}>
                        <p className="text-[10px] uppercase tracking-[0.2em]" style={{ color: c }}>{t}</p>
                        <p className="mt-2 text-sm leading-relaxed text-white/80">{body}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </Panel>
        </>
      )}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-end">
        <Cmd as={Link} solid={false} href={`${base}/dashboard/interview/${interviewId}`}>{">"} Relaunch</Cmd>
        <Cmd as={Link} href={`${base}/dashboard`}>{">"} Command center</Cmd>
      </div>
    </Shell>
  );
}

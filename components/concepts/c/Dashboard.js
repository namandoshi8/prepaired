"use client";

import Link from "next/link";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { useCreateInterview, useInterviewList } from "@/hooks/useInterview";
import { C, Cmd, Flag, Heading, Panel, Shell } from "./ui";

function NewMission({ base }) {
  const { fields, setField, submit, loading } = useCreateInterview(base);
  return (
    <Panel label="new_mission.config" right={<span style={{ color: loading ? C.amber : C.green }}>{loading ? "● generating" : "● ready"}</span>} className="h-full">
      <form onSubmit={submit} className="flex flex-col gap-4">
        <Flag name="role" label="Target role" placeholder='"Backend Engineer"' required maxLength={200} value={fields.jobPosition} onChange={setField("jobPosition")} />
        <Flag name="exp" type="number" label="Years of experience" min={0} max={50} placeholder="3" required value={fields.jobExperience} onChange={setField("jobExperience")} />
        <Flag name="jd" textarea label="Job description / stack" placeholder="Go, Postgres, Kafka, distributed systems..." required maxLength={2000} value={fields.jobDescription} onChange={setField("jobDescription")} />
        <Cmd type="submit" disabled={loading} className="py-3.5">
          {loading ? <><Loader2 className="animate-spin" /> generate --questions 5 ...</> : <>{">"} Generate mission</>}
        </Cmd>
      </form>
    </Panel>
  );
}

export default function Dashboard({ base }) {
  const { user } = useAuth();
  const interviews = useInterviewList();
  const count = interviews?.length ?? 0;

  return (
    <Shell base={base}>
      <section className="animate-fade-up pt-4">
        <Heading kicker={`welcome back, ${(user?.name || "operator").split(" ")[0].toLowerCase()}`}>
          Command <span style={{ color: C.line, textShadow: `0 0 24px ${C.line}88` }}>center</span>
        </Heading>
      </section>

      <div className="mt-8 grid gap-3 lg:grid-cols-[1.1fr_1fr]">
        <div className="animate-fade-up [animation-delay:100ms]"><NewMission base={base} /></div>
        <div className="grid animate-fade-up grid-cols-2 gap-3 [animation-delay:200ms]">
          <Panel label="Missions run"><p className="text-4xl font-bold" style={{ color: C.line }}>{interviews ? String(count).padStart(2, "0") : "--"}</p></Panel>
          <Panel label="Questions / mission"><p className="text-4xl font-bold" style={{ color: C.amber }}>05</p></Panel>
          <Panel label="Mode" className="col-span-2">
            <p className="text-sm" style={{ color: C.dim }}>
              <span style={{ color: C.green }}>VOICE</span> · speak your answers · speech → text live · AI rating 0–5 · ideal answer stored
            </p>
          </Panel>
          <Panel label="Radar" className="col-span-2 flex items-center gap-5">
            <div className="relative size-20 shrink-0 rounded-full border" style={{ borderColor: `${C.line}33` }}>
              <span className="absolute inset-0 animate-spin-slow rounded-full" style={{ background: `conic-gradient(from 0deg, ${C.line}55, transparent 25%)` }} />
            </div>
            <p className="text-xs leading-relaxed" style={{ color: C.dim }}>Scanning for your next interview. Configure a mission to begin the simulation.</p>
          </Panel>
        </div>
      </div>

      <section className="mt-10">
        <Panel label="mission_log" right={<span>{count} entries</span>}>
          <div className="hidden grid-cols-[110px_1fr_70px_200px] gap-4 border-b pb-2 text-[10px] uppercase tracking-[0.2em] md:grid" style={{ borderColor: `${C.line}22`, color: C.dim }}>
            <span>date</span><span>target role</span><span>exp</span><span className="text-right">actions</span>
          </div>
          {interviews === null && <p className="py-6 text-sm" style={{ color: C.dim }}>loading log<span className="animate-blink">_</span></p>}
          {interviews?.length === 0 && <p className="py-6 text-sm" style={{ color: C.dim }}>log empty · no missions run yet</p>}
          {interviews?.map((it, i) => (
            <div key={it.mockId} className="grid animate-fade-up gap-2 border-b py-4 text-sm md:grid-cols-[110px_1fr_70px_200px] md:items-center md:gap-4" style={{ borderColor: `${C.line}14`, animationDelay: `${i * 50}ms` }}>
              <span className="text-xs" style={{ color: C.dim }}>{it.createdAt}</span>
              <span className="min-w-0">
                <span className="block truncate text-white">{it.jobPosition}</span>
                <span className="block truncate text-xs" style={{ color: C.dim }}>{it.jobDescription}</span>
              </span>
              <span style={{ color: C.amber }}>{it.jobExperience}y</span>
              <span className="flex gap-2 md:justify-end">
                <Cmd as={Link} solid={false} href={`${base}/dashboard/interview/${it.mockId}/feedback`} className="px-3 py-2">Report</Cmd>
                <Cmd as={Link} href={`${base}/dashboard/interview/${it.mockId}`} className="px-3 py-2">Relaunch</Cmd>
              </span>
            </div>
          ))}
        </Panel>
      </section>
    </Shell>
  );
}

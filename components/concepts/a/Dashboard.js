"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { BarChart3, CalendarDays, Loader2, PhoneCall, Phone, Sparkles, X } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { useCreateInterview, useInterviewList } from "@/hooks/useInterview";
import { Field, GhostButton, Orb, Panel, PrimaryButton, Shell, Skeleton } from "./ui";

function NewCallPanel({ base, onClose }) {
  const { fields, setField, submit, loading } = useCreateInterview(base);
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-3 text-white backdrop-blur-md sm:items-center" onClick={() => !loading && onClose()}>
      <Panel className="relative bg-[#12151c] backdrop-blur-none max-h-[92dvh] w-full max-w-lg animate-in fade-in slide-in-from-bottom-4 overflow-y-auto p-6 sm:p-8" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} disabled={loading} className="absolute right-4 top-4 rounded-full p-2 text-white/50 hover:bg-white/5 hover:text-white" aria-label="Close">
          <X className="size-4" />
        </button>
        <div className="flex items-center gap-4">
          <Orb size="sm" speaking={loading} />
          <div>
            <h2 className="font-display text-xl font-bold">Brief your interviewer</h2>
            <p className="text-sm text-white/50">They&apos;ll prepare 5 questions for this role.</p>
          </div>
        </div>
        <form onSubmit={submit} className="mt-6 flex flex-col gap-4">
          <Field label="Job role / position" placeholder="Frontend Engineer" required maxLength={200} value={fields.jobPosition} onChange={setField("jobPosition")} />
          <Field label="Job description / tech stack" textarea placeholder="React, TypeScript, design systems..." required maxLength={2000} value={fields.jobDescription} onChange={setField("jobDescription")} />
          <Field label="Years of experience" type="number" min={0} max={50} placeholder="2" required value={fields.jobExperience} onChange={setField("jobExperience")} />
          <div className="mt-2 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <GhostButton type="button" onClick={onClose} disabled={loading}>Cancel</GhostButton>
            <PrimaryButton type="submit" disabled={loading}>
              {loading ? <><Loader2 className="animate-spin" /> Preparing questions...</> : <><Sparkles /> Prepare interview</>}
            </PrimaryButton>
          </div>
        </form>
      </Panel>
    </div>,
    document.body
  );
}

export default function Dashboard({ base }) {
  const { user } = useAuth();
  const interviews = useInterviewList();
  const [open, setOpen] = useState(false);

  return (
    <Shell base={base}>
      <section className="animate-fade-up pt-6">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#5cc8f0]">Interview lobby</p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Hi {user?.name?.split(" ")[0] || "there"}, ready for your next call?
        </h1>
      </section>

      <Panel className="mt-8 flex animate-fade-up flex-col items-center gap-6 overflow-hidden p-8 text-center [animation-delay:100ms] sm:flex-row sm:p-10 sm:text-left">
        <Orb size="md" />
        <div className="flex-1">
          <h2 className="font-display text-2xl font-bold">Start a new mock interview</h2>
          <p className="mt-2 text-white/60">Tell the interviewer about the role and they&apos;ll prepare five questions for you.</p>
        </div>
        <PrimaryButton onClick={() => setOpen(true)} className="w-full sm:w-auto">
          <PhoneCall /> New call
        </PrimaryButton>
      </Panel>

      <section className="mt-12">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-xl font-semibold">Call history</h2>
          {interviews?.length > 0 && <span className="font-mono text-xs text-white/40">{interviews.length} calls</span>}
        </div>
        <div className="mt-4 space-y-3">
          {interviews === null && [0, 1, 2].map((i) => <Skeleton key={i} className="h-20" />)}
          {interviews?.length === 0 && (
            <Panel className="flex flex-col items-center gap-3 px-6 py-12 text-center text-white/50">
              <Phone className="size-8" /> No calls yet. Start your first mock interview above.
            </Panel>
          )}
          {interviews?.map((it, i) => (
            <Panel key={it.mockId} className="flex animate-fade-up flex-col gap-4 p-5 sm:flex-row sm:items-center" style={{ animationDelay: `${i * 60}ms` }}>
              <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[#5cc8f0]/10 text-[#5cc8f0]">
                <Phone className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{it.jobPosition} <span className="font-normal text-white/40">· {it.jobExperience} yrs</span></p>
                <p className="mt-0.5 truncate text-sm text-white/50">{it.jobDescription}</p>
              </div>
              <span className="flex items-center gap-1.5 font-mono text-xs text-white/40"><CalendarDays className="size-3.5" /> {it.createdAt}</span>
              <div className="grid grid-cols-2 gap-2 sm:flex">
                <GhostButton as={Link} href={`${base}/dashboard/interview/${it.mockId}/feedback`} className="py-2"><BarChart3 /> Debrief</GhostButton>
                <PrimaryButton as={Link} href={`${base}/dashboard/interview/${it.mockId}`} className="px-4 py-2 text-sm shadow-none"><PhoneCall /> Redial</PrimaryButton>
              </div>
            </Panel>
          ))}
        </div>
      </section>

      {open && <NewCallPanel base={base} onClose={() => setOpen(false)} />}
    </Shell>
  );
}

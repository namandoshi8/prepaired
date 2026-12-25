"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Loader2, Plus, X } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { useCreateInterview, useInterviewList } from "@/hooks/useInterview";
import { cn } from "@/lib/utils";
import { Highlight, InkButton, Kicker, Line, LineButton, Paper, serif, Shell } from "./ui";

function NewEntry({ base, onClose }) {
  const { fields, setField, submit, loading } = useCreateInterview(base);
  return (
    <Paper className="relative animate-in fade-in slide-in-from-top-2 p-7 sm:p-10">
      <button onClick={onClose} disabled={loading} className="absolute right-4 top-4 rounded-full p-2 text-[#5b6270] hover:bg-[#14171c]/5" aria-label="Close">
        <X className="size-4" />
      </button>
      <Kicker>New practice interview</Kicker>
      <h2 className={`${serif.className} mt-2 text-4xl`}>What are we rehearsing for?</h2>
      <form onSubmit={submit} className="mt-8 grid gap-7 md:grid-cols-[1fr_160px]">
        <Line label="The role" placeholder="Product Designer" required maxLength={200} value={fields.jobPosition} onChange={setField("jobPosition")} />
        <Line label="Years of experience" type="number" min={0} max={50} placeholder="3" required value={fields.jobExperience} onChange={setField("jobExperience")} />
        <Line className="md:col-span-2" textarea label="The job description" placeholder="Paste the description, or list the skills it asks for..." required maxLength={2000} value={fields.jobDescription} onChange={setField("jobDescription")} />
        <div className="flex flex-col-reverse gap-3 sm:flex-row md:col-span-2">
          <InkButton type="submit" disabled={loading}>
            {loading ? <><Loader2 className="animate-spin" /> Writing your questions...</> : <>Write my 5 questions <ArrowUpRight /></>}
          </InkButton>
          <LineButton type="button" onClick={onClose} disabled={loading}>Not now</LineButton>
        </div>
      </form>
    </Paper>
  );
}

export default function Dashboard({ base }) {
  const { user } = useAuth();
  const interviews = useInterviewList();
  const [open, setOpen] = useState(false);
  const first = user?.name?.split(" ")[0];

  return (
    <Shell base={base}>
      <section className="animate-fade-up border-b border-[#14171c]/10 pb-10 pt-6">
        <Kicker>Practice journal{first ? ` · ${first}` : ""}</Kicker>
        <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h1 className={`${serif.className} text-5xl leading-[1.02] sm:text-6xl`}>
            Every rehearsal, <br /><Highlight>on the record.</Highlight>
          </h1>
          {!open && (
            <InkButton onClick={() => setOpen(true)} className="self-start md:self-auto">
              <Plus /> New practice interview
            </InkButton>
          )}
        </div>
      </section>

      {open && <div className="mt-10"><NewEntry base={base} onClose={() => setOpen(false)} /></div>}

      <section className="mt-12">
        <Kicker>Entries</Kicker>
        <div className="mt-4 divide-y divide-[#14171c]/10 border-y border-[#14171c]/10">
          {interviews === null && [0, 1, 2].map((i) => <div key={i} className="h-24 animate-pulse bg-[#14171c]/[0.03]" />)}
          {interviews?.length === 0 && (
            <p className={`${serif.className} py-14 text-center text-3xl italic text-[#5b6270]`}>Your journal is empty. Write the first entry.</p>
          )}
          {interviews?.map((it, i) => (
            <article key={it.mockId} className="group grid animate-fade-up gap-4 py-7 md:grid-cols-[120px_1fr_auto] md:items-center" style={{ animationDelay: `${i * 60}ms` }}>
              <p className="text-sm text-[#5b6270]">{it.createdAt}</p>
              <div className="min-w-0">
                <h3 className={`${serif.className} text-3xl transition-colors group-hover:text-[#2b8fc4]`}>
                  {it.jobPosition} <span className="italic text-[#5b6270]">· {it.jobExperience} yrs</span>
                </h3>
                <p className="mt-1 line-clamp-1 text-[#5b6270]">{it.jobDescription}</p>
              </div>
              <div className="flex gap-3">
                <LineButton as={Link} href={`${base}/dashboard/interview/${it.mockId}/feedback`} className="px-4 py-2">Read debrief</LineButton>
                <InkButton as={Link} href={`${base}/dashboard/interview/${it.mockId}`} className="px-5 py-2 text-sm">Rehearse again</InkButton>
              </div>
            </article>
          ))}
        </div>
      </section>
    </Shell>
  );
}

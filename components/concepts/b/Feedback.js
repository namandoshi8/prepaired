"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { useFeedback, useInterview } from "@/hooks/useInterview";
import { Dots, Grade, Highlight, InkButton, Kicker, LineButton, Paper, ROMAN, serif, Shell } from "./ui";

export default function Feedback({ base }) {
  const { interviewId } = useParams();
  const { interview } = useInterview(interviewId);
  const { answers, average } = useFeedback(interviewId);
  const verdict = average >= 4 ? "Excellent work." : average >= 3 ? "A solid rehearsal." : "A useful first draft.";

  return (
    <Shell base={base}>
      {answers === null ? (
        <div className="mt-10 h-72 animate-pulse rounded-sm bg-[#14171c]/[0.04]" />
      ) : answers.length === 0 ? (
        <section className="py-20 text-center">
          <p className={`${serif.className} text-5xl`}>Nothing to <span className="italic">debrief</span> yet.</p>
          <p className="mt-4 text-[#5b6270]">Save at least one answer during the interview to get your coach&apos;s notes.</p>
          <InkButton as={Link} href={`${base}/dashboard/interview/${interviewId}/start`} className="mt-8">Return to the rehearsal <ArrowUpRight /></InkButton>
        </section>
      ) : (
        <>
          {/* report header */}
          <section className="grid animate-fade-up items-end gap-10 border-b border-[#14171c]/15 pb-12 pt-6 md:grid-cols-[1fr_auto]">
            <div>
              <Kicker>Interview debrief · {interview?.jobPosition} · {interview?.createdAt}</Kicker>
              <h1 className={`${serif.className} mt-5 text-6xl leading-[0.98] sm:text-7xl`}>
                <Highlight>{verdict}</Highlight>
              </h1>
              <p className="mt-5 max-w-lg text-lg text-[#5b6270]">
                You answered {answers.length} {answers.length === 1 ? "question" : "questions"}. Below: your words, your coach&apos;s notes, and the answer that would have landed.
              </p>
            </div>
            <div className="text-right">
              <p className={`${serif.className} text-[7rem] leading-none sm:text-[9rem]`}>{average.toFixed(1)}</p>
              <Kicker>out of 5 overall</Kicker>
            </div>
          </section>

          {/* per question */}
          <div className="divide-y divide-[#14171c]/10">
            {answers.map((a, i) => (
              <article key={a.id ?? i} className="grid animate-fade-up gap-8 py-12 lg:grid-cols-[80px_1fr]" style={{ animationDelay: `${150 + i * 80}ms` }}>
                <p className={`${serif.className} text-5xl italic text-[#2b8fc4]`}>{ROMAN[i]}.</p>
                <div>
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <h2 className={`${serif.className} text-3xl leading-tight sm:text-4xl`}>{a.question}</h2>
                    <div className="flex items-center gap-3"><Dots value={a.rating} /><Grade value={a.rating} /></div>
                  </div>
                  <div className="mt-8 grid gap-6 md:grid-cols-3">
                    <div>
                      <Kicker>What you said</Kicker>
                      <p className="mt-3 leading-relaxed text-[#14171c]/80">{a.userAnswer || <span className="italic text-[#5b6270]">No answer recorded</span>}</p>
                    </div>
                    <div className="border-l-2 border-[#e8694a] pl-5">
                      <p className={`${serif.className} text-xl italic text-[#e8694a]`}>Coach&apos;s note</p>
                      <p className="mt-2 leading-relaxed">{a.feedback}</p>
                    </div>
                    <Paper className="p-5">
                      <Kicker className="text-[#2f9e6e]">The model answer</Kicker>
                      <p className="mt-3 leading-relaxed text-[#14171c]/85">{a.correctAnswer}</p>
                    </Paper>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
      <div className="mt-6 flex flex-col gap-3 border-t border-[#14171c]/10 pt-8 sm:flex-row sm:justify-end">
        <LineButton as={Link} href={`${base}/dashboard/interview/${interviewId}`}>Rehearse again</LineButton>
        <InkButton as={Link} href={`${base}/dashboard`}>Back to the journal <ArrowUpRight /></InkButton>
      </div>
    </Shell>
  );
}

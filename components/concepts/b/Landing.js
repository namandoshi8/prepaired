"use client";

import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import Reveal from "@/components/Reveal";
import { serif, Shell } from "./ui";

/* Concept B — "The Debrief"
   Editorial, warm and human. The product is presented as a coach's marked-up report. */



const REPORT = [
  { q: "Tell me about yourself.", r: 5 },
  { q: "Why do you want this role?", r: 4 },
  { q: "Describe a design you'd redo.", r: 3 },
  { q: "How do you handle tough feedback?", r: 5 },
  { q: "Walk me through your process.", r: 4 },
];

function Dots({ value }) {
  return (
    <span className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={`size-2 rounded-full ${i < value ? "bg-[#2b8fc4]" : "bg-[#14171c]/15"}`} />
      ))}
    </span>
  );
}

function ReportCard() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      {/* paper stack */}
      <div className="absolute inset-0 translate-x-3 translate-y-3 rotate-[3deg] rounded-sm bg-[#ebe5d8]" />
      <div className="relative -rotate-[1.5deg] rounded-sm bg-[#fffdf8] p-7 shadow-[0_30px_60px_-30px_rgb(20_23_28/0.45)] sm:p-9">
        <div className="flex items-start justify-between border-b border-dashed border-[#14171c]/20 pb-5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.25em] text-[#5b6270]">Interview debrief</p>
            <p className={`${serif.className} mt-1 text-2xl`}>Product Designer</p>
          </div>
          <div className="text-right">
            <p className={`${serif.className} text-5xl leading-none`}>4.2</p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-[#5b6270]">out of 5</p>
          </div>
        </div>
        <ul className="mt-5 space-y-3.5">
          {REPORT.map(({ q, r }, i) => (
            <li key={q} className="relative flex items-center justify-between gap-4 text-sm">
              <span className="text-[#14171c]/80">
                <span className="mr-2 text-[#5b6270]">{i + 1}.</span>
                {q}
              </span>
              <Dots value={r} />
              {i === 2 && (
                <>
                  {/* red-pen circle drawn around this answer */}
                  <svg className="pointer-events-none absolute -inset-x-3 -inset-y-2.5 h-[calc(100%+20px)] w-[calc(100%+24px)]" viewBox="0 0 300 56" fill="none" preserveAspectRatio="none">
                    <path
                      d="M10 30 C 20 6, 150 0, 270 10 C 300 14, 298 44, 260 50 C 180 58, 40 56, 14 40 C 2 32, 20 18, 40 14"
                      stroke="#e8694a"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeDasharray="700"
                      vectorEffect="non-scaling-stroke"
                      style={{ "--len": 700 }}
                      className="animate-draw [animation-delay:900ms]"
                    />
                  </svg>
                  <span className={`${serif.className} absolute -left-40 top-1/2 hidden -translate-y-1/2 -rotate-[8deg] whitespace-nowrap text-lg italic text-[#e8694a] lg:block`}>
                    lead with the result →
                  </span>
                </>
              )}
            </li>
          ))}
        </ul>

        <div className="mt-6 rounded-sm bg-[#2b8fc4]/[0.08] p-4 text-sm leading-relaxed text-[#14171c]/80">
          <span className="font-semibold text-[#14171c]">Coach&apos;s note: </span>
          Clear, confident storytelling. On Q3, open with the outcome before the process.
        </div>
      </div>
    </div>
  );
}

const BEFORE = [
  { t: "So, um, basically I was working on this project and", cut: true },
  { t: "there were a lot of things going on, and I think", cut: true },
  { t: "eventually we kind of improved the checkout.", cut: false },
];

const AFTER = [
  { label: "Situation", t: "Checkout drop-off had climbed to 38%." },
  { label: "Task", t: "I owned the redesign of the payment step." },
  { label: "Action", t: "Ran 6 user interviews and cut the form from 9 fields to 4." },
  { label: "Result", t: "Drop-off fell to 21% within a month." },
];

export default function Landing({ base }) {
  return (
    <Shell base={base} nav={[["#how-it-works", "How it works"], ["#first-take", "First take, final take"]]} full>
      {/* HERO */}
      <section className="relative mx-auto grid max-w-6xl items-center gap-16 px-5 pb-24 pt-8 lg:grid-cols-[1.15fr_1fr] lg:pt-16">
        <div className="animate-fade-up">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#5b6270]">AI interview coach · Est. 2025</p>
          <h1 className={`${serif.className} mt-6 text-6xl leading-[0.95] sm:text-7xl lg:text-[6.5rem]`}>
            Walk in{" "}
            <span className="relative inline-block italic">
              <span className="absolute inset-x-[-4px] bottom-[0.12em] h-[0.38em] origin-left animate-grow-x rounded-sm bg-[#ffe27a] [animation-delay:400ms]" />
              <span className="relative">prepared.</span>
            </span>
            <br />
            Walk out hired.
          </h1>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-[#5b6270]">
            Rehearse out loud with an AI interviewer that knows the role. Then read your debrief: honest ratings, a
            coach&apos;s notes and the answer that would have landed.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link
              href={`${base}/dashboard`}
              className="group inline-flex items-center gap-2 rounded-full bg-[#14171c] px-7 py-4 text-[#f7f4ee] transition hover:bg-[#2b8fc4]"
            >
              Begin a practice interview
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <span className="text-sm text-[#5b6270]">Free · 5 questions · ~10 minutes</span>
          </div>
        </div>
        <div className="animate-fade-up [animation-delay:200ms]">
          <ReportCard />
        </div>
      </section>

      {/* QUOTE BAND */}
      <section className="relative border-y border-[#14171c]/10 bg-[#14171c] px-5 py-16 text-center text-[#f7f4ee]">
        <Reveal>
          <p className={`${serif.className} mx-auto max-w-3xl text-3xl leading-snug sm:text-4xl`}>
            “The best interview answers aren&apos;t memorised.{" "}
            <span className="italic text-[#ffe27a]">They&apos;re rehearsed.”</span>
          </p>
        </Reveal>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="relative mx-auto max-w-6xl scroll-mt-10 px-5 py-24">
        <Reveal className="max-w-xl">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#5b6270]">How it works</p>
          <h2 className={`${serif.className} mt-3 text-5xl leading-tight`}>
            Three steps. <span className="italic">One rehearsal.</span>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-px overflow-hidden rounded-sm border border-[#14171c]/10 bg-[#14171c]/10 md:grid-cols-3">
          {[
            ["I.", "Brief the interviewer", "Share the job title, description and your years of experience."],
            ["II.", "Answer out loud", "Five tailored questions. Speak naturally: your words are transcribed as you go."],
            ["III.", "Read your debrief", "A rating for every answer, a coach's feedback and an ideal answer to study."],
          ].map(([n, title, text], i) => (
            <Reveal key={n} delay={i * 120} className="bg-[#f7f4ee] p-8">
              <p className={`${serif.className} text-5xl italic text-[#2b8fc4]`}>{n}</p>
              <h3 className={`${serif.className} mt-6 text-3xl`}>{title}</h3>
              <p className="mt-3 leading-relaxed text-[#5b6270]">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FIRST TAKE, FINAL TAKE */}
      <section id="first-take" className="relative mx-auto max-w-6xl scroll-mt-10 px-5 pb-24">
        <Reveal className="max-w-xl">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#5b6270]">First take, final take</p>
          <h2 className={`${serif.className} mt-3 text-5xl leading-tight`}>
            Same story. <span className="italic">Better told.</span>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Reveal className="rounded-sm border border-[#14171c]/10 bg-[#fffdf8] p-7">
            <div className="flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#5b6270]">First attempt</p>
              <span className="rounded-full bg-[#e8694a]/10 px-3 py-1 text-sm font-semibold text-[#c4512f]">2/5</span>
            </div>
            <p className="mt-5 text-lg leading-relaxed">
              {BEFORE.map(({ t, cut }) => (
                <span key={t} className={cut ? "text-[#14171c]/40 line-through decoration-[#e8694a] decoration-2" : ""}>
                  {t}{" "}
                </span>
              ))}
            </p>
            <p className={`${serif.className} mt-6 text-lg italic text-[#e8694a]`}>“What changed, and by how much?”</p>
          </Reveal>
          <Reveal delay={150} className="rounded-sm border border-[#14171c]/10 bg-[#fffdf8] p-7">
            <div className="flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#5b6270]">After practice</p>
              <span className="rounded-full bg-[#2f9e6e]/10 px-3 py-1 text-sm font-semibold text-[#2f9e6e]">5/5</span>
            </div>
            <dl className="mt-5 space-y-3">
              {AFTER.map(({ label, t }) => (
                <div key={label} className="grid grid-cols-[88px_1fr] gap-3 text-[15px] leading-relaxed">
                  <dt className="text-[11px] uppercase tracking-[0.2em] text-[#2b8fc4] pt-1">{label}</dt>
                  <dd>{t}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="relative mx-auto max-w-6xl px-5 pb-28 text-center">
        <Reveal>
          <h2 className={`${serif.className} text-5xl leading-tight sm:text-6xl`}>
            Your next interview <br className="hidden sm:block" />
            <span className="italic">deserves a rehearsal.</span>
          </h2>
          <ul className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-[#5b6270]">
            {["Free to start", "Any role, any level", "Ratings + ideal answers"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check className="size-4 text-[#2f9e6e]" /> {t}
              </li>
            ))}
          </ul>
          <Link href={`${base}/sign-up`} className="mt-10 inline-flex rounded-full bg-[#14171c] px-8 py-4 text-[#f7f4ee] transition hover:bg-[#2b8fc4]">
            Create your free account
          </Link>
        </Reveal>
      </section>

    </Shell>
  );
}

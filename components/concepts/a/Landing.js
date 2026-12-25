"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Captions,
  ClipboardList,
  Mic,
  MessagesSquare,
  PhoneOff,
  Sparkles,
  Star,
  User,
  Video,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import { Shell } from "./ui";

/* Concept A — "The Interview Room"
   The landing page *is* the interview: a live call with your AI interviewer. */

const QUESTIONS = [
  "Walk me through a project you're most proud of.",
  "How would you make a slow React page fast again?",
  "Tell me about a time you disagreed with your manager.",
  "How do you prioritise when everything is urgent?",
];

const ROLES = [
  "Frontend Engineer", "Product Manager", "Data Analyst", "UX Designer", "Backend Engineer",
  "DevOps Engineer", "Business Analyst", "Marketing Manager", "Sales Executive", "Graphic Designer",
  "Full Stack Developer", "HR Generalist",
];

function useTyping(lines, speed = 38, pause = 2200) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  useEffect(() => {
    const line = lines[i % lines.length];
    if (text.length < line.length) {
      const t = setTimeout(() => setText(line.slice(0, text.length + 1)), speed);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => { setText(""); setI((n) => n + 1); }, pause);
    return () => clearTimeout(t);
  }, [text, i, lines, speed, pause]);
  return { text, index: i % lines.length };
}

function CallTimer() {
  const [s, setS] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setS((n) => n + 1), 1000);
    return () => clearInterval(id);
  }, []);
  return <span>{String(Math.floor(s / 60)).padStart(2, "0")}:{String(s % 60).padStart(2, "0")}</span>;
}

function InterviewerOrb() {
  return (
    <div className="relative flex size-40 items-center justify-center sm:size-48">
      {[0, 0.9, 1.8].map((d) => (
        <span key={d} className="absolute inset-0 animate-ripple rounded-full border border-[#5cc8f0]/40" style={{ animationDelay: `${d}s` }} />
      ))}
      <span className="absolute inset-3 animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,#5cc8f0,#7c8cff,#b0e0f0,#5cc8f0)] blur-xl opacity-70" />
      <span className="relative size-28 animate-breathe rounded-full bg-[radial-gradient(circle_at_30%_30%,#e6f7ff,#5cc8f0_45%,#3a4bd8_100%)] shadow-[0_0_80px_-10px_#5cc8f0] sm:size-32" />
    </div>
  );
}

function SpeakingBars({ className = "", n = 5, color = "bg-[#5cc8f0]" }) {
  return (
    <span className={`flex h-4 items-center gap-[3px] ${className}`}>
      {Array.from({ length: n }).map((_, i) => (
        <span key={i} className={`h-full w-[3px] origin-center animate-wave rounded-full ${color}`} style={{ animationDelay: `${i * 130}ms` }} />
      ))}
    </span>
  );
}

function CallWindow() {
  const { text, index } = useTyping(QUESTIONS);
  return (
    <div className="relative">
      <div className="absolute -inset-10 -z-10 rounded-full bg-[#5cc8f0]/10 blur-3xl" />
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#12151c]/90 shadow-[0_40px_120px_-30px_rgb(0_0_0/0.9)] backdrop-blur">
        {/* top bar */}
        <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] px-4 py-3 text-xs sm:px-5">
          <div className="flex min-w-0 items-center gap-2 text-white/70">
            <MessagesSquare className="size-4 shrink-0 text-[#5cc8f0]" />
            <span className="truncate">Mock interview · Frontend Engineer</span>
          </div>
          <span className="flex shrink-0 items-center gap-2 rounded-full bg-[#ff5a5f]/15 px-2.5 py-1 font-mono text-[#ff8a8d]">
            <span className="size-1.5 animate-pulse rounded-full bg-[#ff5a5f]" /> LIVE <CallTimer />
          </span>
        </div>

        {/* stage */}
        <div className="relative flex min-h-[320px] flex-col items-center justify-center gap-5 bg-[radial-gradient(ellipse_at_center,#1a2233,transparent_70%)] px-5 pb-24 pt-10 sm:min-h-[380px]">
          <InterviewerOrb />
          <div className="flex items-center gap-2 text-sm text-white/80">
            prepAIred Interviewer <SpeakingBars />
          </div>

          {/* you (picture in picture) */}
          <div className="absolute bottom-4 right-4 flex h-24 w-32 flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#0b0d12] sm:h-28 sm:w-40">
            <User className="size-8 text-white/30" />
            <span className="absolute bottom-2 left-2 flex items-center gap-1.5 rounded-md bg-black/50 px-1.5 py-0.5 text-[10px] text-white/80">
              <Mic className="size-3 text-[#3ddc97]" /> You
            </span>
          </div>
        </div>

        {/* captions */}
        <div className="border-t border-white/[0.06] bg-black/30 px-5 py-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5cc8f0]">Question {index + 1} of 5</p>
          <p className="mt-1.5 min-h-[3rem] text-base text-white sm:text-lg">
            {text}
            <span className="ml-0.5 inline-block h-5 w-[2px] translate-y-1 animate-blink bg-[#5cc8f0]" />
          </p>
        </div>

        {/* controls */}
        <div className="flex items-center justify-center gap-3 border-t border-white/[0.06] px-5 py-4">
          {[Mic, Video, Captions].map((Icon, i) => (
            <span key={i} className="flex size-11 items-center justify-center rounded-full bg-white/[0.06] text-white/80">
              <Icon className="size-5" />
            </span>
          ))}
          <span className="flex h-11 items-center gap-2 rounded-full bg-[#ff5a5f] px-5 text-sm font-semibold text-white">
            <PhoneOff className="size-4" /> End
          </span>
        </div>
      </div>
    </div>
  );
}

const PHASES = [
  { Icon: ClipboardList, title: "Brief", time: "30 sec", text: "Tell the interviewer the role, the job description and your experience." },
  { Icon: Video, title: "Interview", time: "~10 min", text: "Five questions, asked one at a time. Answer out loud with your camera on." },
  { Icon: Star, title: "Debrief", time: "instant", text: "A rating out of 5 for every answer, specific feedback and an ideal answer." },
];

export default function Landing({ base }) {
  return (
    <Shell base={base} nav={[["#how", "How it works"], ["#debrief", "Debrief"], ["#roles", "Roles"]]}>
      <div className="-mx-5">

      {/* HERO */}
      <section className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-10 lg:grid-cols-[1fr_1.1fr] lg:pt-16">
        <div className="animate-fade-up text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#3ddc97]/30 bg-[#3ddc97]/10 px-3 py-1 text-xs text-[#7ff0bd]">
            <span className="size-1.5 animate-pulse rounded-full bg-[#3ddc97]" /> Your interviewer is online
          </span>
          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Rehearse with an interviewer that{" "}
            <span className="bg-gradient-to-r from-[#5cc8f0] via-[#b0e0f0] to-[#7c8cff] bg-clip-text text-transparent">never gets tired.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-lg text-white/60 lg:mx-0">
            prepAIred runs a realistic mock interview for the exact job you want, listens to your spoken answers, and debriefs you the moment you finish.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
            <Link
              href={`${base}/dashboard`}
              className="group flex w-full items-center justify-center gap-2 rounded-full bg-[#5cc8f0] px-7 py-3.5 font-semibold text-[#06121a] shadow-[0_0_40px_-8px_#5cc8f0] transition hover:brightness-110 sm:w-auto"
            >
              <Video className="size-5" /> Join your mock interview
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a href="#how" className="w-full rounded-full px-6 py-3.5 text-center text-white/70 hover:text-white sm:w-auto">
              How it works
            </a>
          </div>
        </div>
        <div className="animate-fade-up" style={{ animationDelay: "150ms" }}>
          <CallWindow />
        </div>
      </section>

      {/* ROLES MARQUEE */}
      <section id="roles" className="relative z-10 border-y border-white/[0.06] bg-white/[0.02] py-6">
        <p className="mb-4 text-center font-mono text-[11px] uppercase tracking-[0.25em] text-white/40">Practice for any role</p>
        <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
          <div className="flex w-max animate-marquee gap-3">
            {[...ROLES, ...ROLES].map((r, i) => (
              <span key={i} className="whitespace-nowrap rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/70">
                {r}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* HOW */}
      <section id="how" className="relative z-10 mx-auto max-w-6xl scroll-mt-10 px-5 py-24">
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">One session. Three phases.</h2>
          <p className="mt-3 text-white/60">Just like the real thing, minus the nerves.</p>
        </Reveal>
        <div className="relative mt-12 grid gap-5 md:grid-cols-3">
          <div className="absolute left-0 right-0 top-[52px] hidden h-px md:block">
            <div className="h-full origin-left animate-grow-x bg-gradient-to-r from-[#5cc8f0] via-[#7c8cff] to-[#3ddc97]" />
          </div>
          {PHASES.map(({ Icon, title, time, text }, i) => (
            <Reveal key={title} delay={i * 150} className="relative rounded-3xl border border-white/[0.08] bg-[#12151c] p-6">
              <div className="flex items-center justify-between">
                <span className="relative flex size-12 items-center justify-center rounded-2xl bg-[#0b0d12] text-[#5cc8f0] ring-1 ring-white/10">
                  <Icon className="size-5" />
                </span>
                <span className="font-mono text-xs text-white/40">{time}</span>
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold">{String(i + 1).padStart(2, "0")} · {title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* DEBRIEF */}
      <section id="debrief" className="relative z-10 mx-auto max-w-6xl scroll-mt-10 px-5 pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">The debrief starts when you hang up.</h2>
            <p className="mt-4 text-white/60">
              Every answer you give is transcribed and reviewed. You get a rating, the feedback a good interviewer would
              give you, and an ideal answer to compare with your own.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-white/80">
              {["Rated out of 5, question by question", "Specific, actionable feedback", "Ideal answers to learn from", "Every past interview saved"].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <Sparkles className="size-4 text-[#5cc8f0]" /> {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={150} className="rounded-3xl border border-white/[0.08] bg-[#12151c] p-6">
            <div className="flex items-start justify-between gap-4">
              <p className="font-medium">Q2 · How would you make a slow React page fast again?</p>
              <span className="shrink-0 rounded-full bg-[#3ddc97]/15 px-3 py-1 font-mono text-sm font-bold text-[#7ff0bd]">4/5</span>
            </div>
            <div className="mt-5 space-y-3 text-sm">
              <div className="rounded-2xl bg-white/[0.04] p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">Your answer</p>
                <p className="mt-1.5 text-white/80">
                  “I&apos;d profile it first with the React DevTools profiler, then memoize the expensive list and lazy-load the
                  charts below the fold…”
                </p>
              </div>
              <div className="rounded-2xl bg-[#5cc8f0]/[0.08] p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5cc8f0]">Feedback</p>
                <p className="mt-1.5 text-white/80">
                  Strong, measured approach. Mention how you&apos;d confirm the improvement, e.g. a before/after metric, to make it a 5.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 mx-auto max-w-6xl px-5 pb-28">
        <Reveal className="flex flex-col items-center gap-6 rounded-[2rem] border border-white/[0.08] bg-gradient-to-b from-[#16203a] to-[#12151c] px-6 py-16 text-center">
          <span className="relative flex size-16 items-center justify-center">
            <span className="absolute inset-0 animate-ripple rounded-full bg-[#5cc8f0]/30" />
            <span className="relative size-12 animate-breathe rounded-full bg-[radial-gradient(circle_at_30%_30%,#e6f7ff,#5cc8f0_45%,#3a4bd8)]" />
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Your interviewer is waiting.</h2>
          <Link href={`${base}/sign-up`} className="rounded-full bg-white px-7 py-3.5 font-semibold text-[#0b0d12] transition hover:bg-[#b0e0f0]">
            Start your first session, free
          </Link>
        </Reveal>
      </section>

      </div>
    </Shell>
  );
}

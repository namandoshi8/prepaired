"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Activity, AudioLines, BookOpenCheck, Cpu, Gauge, Radar, Terminal } from "lucide-react";
import Reveal from "@/components/Reveal";
import { C, Shell } from "./ui";

/* Concept C — "Mission Control"
   A HUD / terminal take: the interview is a simulation you launch, monitor and debrief. */


const SCRIPT = [
  { kind: "cmd", text: 'load --role "Backend Engineer" --exp 3' },
  { kind: "ok", text: "job description parsed · 14 skills detected" },
  { kind: "cmd", text: "generate --questions 5" },
  { kind: "out", text: "Q1  Design a rate limiter for a public API" },
  { kind: "out", text: "Q2  How would you debug a slow SQL query?" },
  { kind: "out", text: "Q3  Explain idempotency in payment systems" },
  { kind: "cmd", text: "start --mic on --cam on" },
  { kind: "live", text: "session live · listening for your answer" },
  { kind: "cmd", text: "rate --answer Q1" },
  { kind: "score", text: "4/5 · strong design, mention token-bucket refill" },
];

function TerminalWindow() {
  const [lines, setLines] = useState([]); // fully rendered lines
  const [typing, setTyping] = useState(""); // current command being typed
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step >= SCRIPT.length) {
      const t = setTimeout(() => { setLines([]); setStep(0); }, 3500);
      return () => clearTimeout(t);
    }
    const item = SCRIPT[step];
    if (item.kind === "cmd" && typing.length < item.text.length) {
      const t = setTimeout(() => setTyping(item.text.slice(0, typing.length + 1)), 28);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setLines((l) => [...l, item]);
      setTyping("");
      setStep((s) => s + 1);
    }, item.kind === "cmd" ? 250 : 420);
    return () => clearTimeout(t);
  }, [step, typing]);

  const color = { ok: C.green, out: "#cfe9f0", live: C.red, score: C.amber };
  const prefix = { ok: "✓", out: " ", live: "●", score: "★" };

  return (
    <div className="overflow-hidden rounded-xl border" style={{ borderColor: `${C.line}33`, background: `${C.panel}ee` }}>
      <div className="flex items-center justify-between border-b px-4 py-2.5 text-[11px]" style={{ borderColor: `${C.line}22`, color: `${C.line}99` }}>
        <span className="flex items-center gap-2">
          <Terminal className="size-3.5" /> prepaired://session
        </span>
        <span>tty01</span>
      </div>
      <div className="h-[300px] overflow-hidden p-4 text-[13px] leading-relaxed sm:h-[320px] sm:text-sm">
        {lines.map((l, i) =>
          l.kind === "cmd" ? (
            <p key={i} style={{ color: C.line }}>
              <span className="opacity-60">$ </span>
              {l.text}
            </p>
          ) : (
            <p key={i} style={{ color: color[l.kind] }}>
              <span className={l.kind === "live" ? "animate-pulse" : ""}>{prefix[l.kind]}</span> {l.text}
            </p>
          )
        )}
        {step < SCRIPT.length && SCRIPT[step].kind === "cmd" && (
          <p style={{ color: C.line }}>
            <span className="opacity-60">$ </span>
            {typing}
            <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-blink" style={{ background: C.line }} />
          </p>
        )}
      </div>
    </div>
  );
}

function Brackets({ color = C.line }) {
  return ["left-0 top-0 border-l border-t", "right-0 top-0 border-r border-t", "bottom-0 left-0 border-b border-l", "bottom-0 right-0 border-b border-r"].map((c) => (
    <span key={c} className={`absolute size-3 ${c}`} style={{ borderColor: color }} />
  ));
}

function Panel({ label, children, className = "" }) {
  return (
    <div className={`relative p-4 ${className}`} style={{ background: `${C.panel}cc` }}>
      <Brackets />
      <p className="text-[10px] uppercase tracking-[0.25em]" style={{ color: `${C.line}99` }}>{label}</p>
      {children}
    </div>
  );
}

function RadarPanel() {
  return (
    <Panel label="Readiness scan" className="flex h-full flex-col">
      <div className="relative mx-auto mt-3 aspect-square w-full max-w-[180px] rounded-full border" style={{ borderColor: `${C.line}33` }}>
        {[0.66, 0.33].map((s) => (
          <span key={s} className="absolute rounded-full border" style={{ inset: `${(1 - s) * 50}%`, borderColor: `${C.line}22` }} />
        ))}
        <span className="absolute inset-0 animate-spin-slow rounded-full" style={{ background: `conic-gradient(from 0deg, ${C.line}55, transparent 25%)` }} />
        {[[30, 40], [62, 28], [70, 64], [38, 70]].map(([x, y], i) => (
          <span key={i} className="absolute size-1.5 animate-pulse rounded-full" style={{ left: `${x}%`, top: `${y}%`, background: C.green, animationDelay: `${i * 300}ms` }} />
        ))}
      </div>
      <p className="mt-3 text-center text-xs" style={{ color: C.green }}>4 strengths located</p>
    </Panel>
  );
}

function Stat({ label, value, sub, color = C.line }) {
  return (
    <Panel label={label}>
      <p className="mt-2 text-3xl font-bold" style={{ color }}>{value}</p>
      <p className="mt-1 text-[11px]" style={{ color: "#8aa3ab" }}>{sub}</p>
    </Panel>
  );
}

const MODULES = [
  { Icon: Cpu, name: "QUESTION_ENGINE", text: "Reads the job title, description and your experience, then generates five interview questions for that role." },
  { Icon: AudioLines, name: "VOICE_CAPTURE", text: "Listens while you answer out loud and turns your speech into text in real time." },
  { Icon: Gauge, name: "FEEDBACK_CORE", text: "Rates every answer out of 5 and explains exactly what to improve." },
  { Icon: BookOpenCheck, name: "ANSWER_ARCHIVE", text: "Stores an ideal answer for each question and keeps every session you've run." },
];

export default function Landing({ base }) {
  return (
    <Shell base={base} nav={[["#modules", "Modules"], ["#telemetry", "Telemetry"]]}>
      <div className="-mx-5">
      {/* HERO */}
      <section className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-10 lg:grid-cols-2 lg:pt-14">
        <div className="animate-fade-up">
          <p className="text-xs uppercase tracking-[0.3em]" style={{ color: C.amber }}>
            {">"} mission: get the offer
          </p>
          <h1 className="mt-5 font-display text-4xl font-bold uppercase leading-[1.02] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Simulate the interview <span style={{ color: C.line, textShadow: `0 0 30px ${C.line}88` }}>before it&apos;s real.</span>
          </h1>
          <p className="mt-6 max-w-lg text-sm leading-relaxed sm:text-base" style={{ color: "#8aa3ab" }}>
            Feed in the job. prepAIred generates the questions, runs a live voice interview and returns a full debrief:
            a rating for every answer, feedback and the ideal response.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href={`${base}/dashboard`}
              className="flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold uppercase tracking-[0.15em] text-black transition hover:brightness-110"
              style={{ background: C.line, boxShadow: `0 0 40px -6px ${C.line}` }}
            >
              {">"} Launch simulation
            </Link>
            <a
              href="#modules"
              className="flex items-center justify-center px-6 py-3.5 text-sm uppercase tracking-[0.15em] transition hover:bg-white/5"
              style={{ border: `1px solid ${C.line}44`, color: C.line }}
            >
              View modules
            </a>
          </div>
        </div>
        <div className="animate-fade-up [animation-delay:150ms]">
          <TerminalWindow />
        </div>
      </section>

      {/* TELEMETRY */}
      <section id="telemetry" className="relative mx-auto max-w-6xl scroll-mt-10 px-5 pb-20">
        <Reveal className="mb-5 flex items-center gap-3 text-xs uppercase tracking-[0.3em]" >
          <Activity className="size-4" style={{ color: C.line }} />
          <span style={{ color: `${C.line}cc` }}>Live telemetry · sample session</span>
          <span className="h-px flex-1" style={{ background: `${C.line}22` }} />
        </Reveal>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal className="sm:row-span-2 [&>div]:h-full"><RadarPanel /></Reveal>
          <Reveal delay={80}><Stat label="Questions" value="05" sub="generated for your role" /></Reveal>
          <Reveal delay={160}><Stat label="Avg rating" value="4.1/5" sub="across 5 answers" color={C.green} /></Reveal>
          <Reveal delay={240}><Stat label="Mode" value="VOICE" sub="speech → text, live" color={C.amber} /></Reveal>
          <Reveal delay={320} className="sm:col-span-1 lg:col-span-3">
            <Panel label="Answer signal">
              <div className="mt-3 flex h-16 items-center gap-[3px]">
                {Array.from({ length: 64 }).map((_, i) => (
                  <span
                    key={i}
                    className="h-full flex-1 origin-center animate-wave rounded-sm"
                    style={{ background: i % 9 === 0 ? C.amber : C.line, opacity: 0.85, animationDelay: `${(i * 73) % 1100}ms` }}
                  />
                ))}
              </div>
            </Panel>
          </Reveal>
        </div>
      </section>

      {/* MODULES */}
      <section id="modules" className="relative mx-auto max-w-6xl scroll-mt-10 px-5 pb-24">
        <Reveal className="mb-8">
          <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
            System <span style={{ color: C.line }}>modules</span>
          </h2>
        </Reveal>
        <div className="grid gap-3 md:grid-cols-2">
          {MODULES.map(({ Icon, name, text }, i) => (
            <Reveal key={name} delay={i * 100} className="group relative p-6 transition-colors hover:bg-white/[0.02]" style={{ background: `${C.panel}cc` }}>
              <Brackets />
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-3 text-sm font-bold tracking-[0.15em]" style={{ color: C.line }}>
                  <Icon className="size-5" /> {name}
                </span>
                <span className="text-[10px] tracking-[0.2em]" style={{ color: C.green }}>● ONLINE</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed" style={{ color: "#8aa3ab" }}>{text}</p>
              <span className="absolute bottom-0 left-0 h-px w-0 transition-all duration-500 group-hover:w-full" style={{ background: C.line }} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative mx-auto max-w-6xl px-5 pb-28">
        <Reveal className="relative overflow-hidden p-10 text-center sm:p-14" style={{ background: `${C.panel}ee` }}>
          <Brackets color={C.amber} />
          <Radar className="mx-auto size-10 animate-spin-slow" style={{ color: C.amber }} />
          <h2 className="mt-5 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">Ready for launch?</h2>
          <p className="mx-auto mt-3 max-w-md text-sm" style={{ color: "#8aa3ab" }}>
            Your first simulation takes about ten minutes. No credit card, no scheduling.
          </p>
          <Link
            href={`${base}/sign-up`}
            className="mt-8 inline-flex px-8 py-4 text-sm font-bold uppercase tracking-[0.15em] text-black"
            style={{ background: C.amber, boxShadow: `0 0 40px -8px ${C.amber}` }}
          >
            {">"} Initialize account
          </Link>
        </Reveal>
      </section>

      </div>
    </Shell>
  );
}

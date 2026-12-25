import Link from "next/link";
import {
  ArrowRight,
  BrainCircuit,
  FileText,
  Mic,
  Sparkles,
  Target,
  Video,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/Reveal";

const FEATURES = [
  {
    Icon: BrainCircuit,
    title: "Questions tailored to you",
    text: "Paste the job description and get interview questions generated for that exact role and experience level.",
    color: "text-brand",
  },
  {
    Icon: Mic,
    title: "Answer out loud",
    text: "Speak your answers like a real interview. Your speech is turned into text as you talk.",
    color: "text-brand-2",
  },
  {
    Icon: Target,
    title: "Instant AI feedback",
    text: "Every answer gets a rating out of 5 and specific tips on what to improve.",
    color: "text-alert",
  },
  {
    Icon: FileText,
    title: "Ideal answers to compare",
    text: "See a model answer next to yours for every question, and track all your past interviews.",
    color: "text-success",
  },
];

const STEPS = [
  { n: "01", title: "Describe the role", text: "Job title, description and your years of experience." },
  { n: "02", title: "Take the interview", text: "Turn on your camera and mic and answer 5 AI-generated questions." },
  { n: "03", title: "Review your report", text: "Ratings, feedback and ideal answers for every question." },
];

function HeroConsole() {
  return (
    <div className="relative mx-auto w-full max-w-md animate-float lg:max-w-none">
      {/* rotating halo */}
      <div className="absolute -inset-6 -z-10 animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,hsl(var(--brand)/0.35),transparent_30%,hsl(var(--brand-2)/0.35),transparent_70%,hsl(var(--brand)/0.35))] blur-3xl" />

      <div className="glass overflow-hidden">
        {/* window bar */}
        <div className="flex items-center justify-between border-b border-foreground/10 px-4 py-3">
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-alert/80" />
            <span className="size-2.5 rounded-full bg-warning/80" />
            <span className="size-2.5 rounded-full bg-success/80" />
          </div>
          <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-pulse-ring rounded-full bg-alert" />
              <span className="relative size-2 rounded-full bg-alert" />
            </span>
            Live session
          </span>
        </div>

        <div className="space-y-4 p-5">
          {/* camera feed */}
          <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl border border-foreground/10 bg-gradient-to-br from-brand-2/20 via-background to-brand/10">
            <div className="absolute inset-0 bg-dots opacity-70" />
            <div className="absolute inset-x-0 top-0 h-1/4 animate-scan bg-gradient-to-b from-transparent via-brand/25 to-transparent" />
            <Video className="relative size-10 text-brand/80" />
            {["left-3 top-3 border-l-2 border-t-2", "right-3 top-3 border-r-2 border-t-2", "bottom-3 left-3 border-b-2 border-l-2", "bottom-3 right-3 border-b-2 border-r-2"].map((c) => (
              <span key={c} className={`absolute size-5 border-brand/70 ${c}`} />
            ))}
          </div>

          {/* question */}
          <div className="rounded-xl border border-foreground/10 bg-foreground/[0.03] p-4">
            <p className="font-mono text-[11px] uppercase tracking-widest text-brand">Question 02 / 05</p>
            <p className="mt-1.5 text-sm text-foreground/90">
              Tell me about a time you optimized a slow React page
              <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-blink bg-brand" />
            </p>
          </div>

          {/* waveform + score */}
          <div className="flex items-center gap-4">
            <div className="flex h-12 flex-1 items-center gap-[3px] rounded-xl border border-foreground/10 bg-foreground/[0.03] px-3">
              {Array.from({ length: 28 }).map((_, i) => (
                <span
                  key={i}
                  className="h-full flex-1 origin-center animate-wave rounded-full bg-gradient-to-t from-brand to-brand-2"
                  style={{ animationDelay: `${(i * 97) % 1100}ms` }}
                />
              ))}
            </div>
            <div className="relative flex size-12 shrink-0 items-center justify-center rounded-full bg-[conic-gradient(hsl(var(--success))_0_80%,hsl(var(--border))_80%_100%)]">
              <span className="flex size-10 items-center justify-center rounded-full bg-background font-display text-sm font-bold text-success">
                4/5
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="overflow-x-clip">
      {/* HERO */}
      <section className="mx-auto grid min-h-[100dvh] max-w-6xl items-center gap-14 px-5 pb-16 pt-28 lg:grid-cols-[1.1fr_1fr] lg:pt-24">
        <div className="text-center lg:text-left">
          <span className="eyebrow animate-fade-up">
            <Sparkles className="size-3.5" /> AI-powered mock interviews
          </span>
          <h1
            className="mt-6 animate-fade-up font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
            style={{ animationDelay: "100ms" }}
          >
            Prepare smarter. <br className="hidden sm:block" />
            <span className="text-gradient">Interview</span> with confidence.
          </h1>
          <p
            className="mx-auto mt-6 max-w-xl animate-fade-up text-base text-muted-foreground sm:text-lg lg:mx-0"
            style={{ animationDelay: "200ms" }}
          >
            Practice with an AI interviewer that knows the job you&apos;re applying for. Answer out loud,
            get rated instantly, and see exactly how to improve.
          </p>
          <div
            className="mt-8 flex animate-fade-up flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start"
            style={{ animationDelay: "300ms" }}
          >
            <Button asChild size="lg" className="group w-full sm:w-auto">
              <Link href="/dashboard">
                Start practicing
                <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
              <a href="#how-it-works">How it works</a>
            </Button>
          </div>
          <dl
            className="mx-auto mt-12 grid max-w-md animate-fade-up grid-cols-3 gap-4 lg:mx-0"
            style={{ animationDelay: "400ms" }}
          >
            {[
              ["5", "questions per round"],
              ["0–5", "rating per answer"],
              ["24/7", "practice anytime"],
            ].map(([value, label]) => (
              <div key={label} className="text-center lg:text-left">
                <dt className="font-display text-2xl font-bold text-foreground sm:text-3xl">{value}</dt>
                <dd className="mt-1 text-xs text-muted-foreground sm:text-sm">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="animate-fade-up" style={{ animationDelay: "250ms" }}>
          <HeroConsole />
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Features</span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Everything you need to <span className="text-gradient">ace it</span>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ Icon, title, text, color }, i) => (
            <Reveal key={title} delay={i * 100} className="glow-card p-6">
              <div className={`flex size-11 items-center justify-center rounded-xl border border-foreground/10 bg-foreground/5 ${color}`}>
                <Icon className="size-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">How it works</span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Three steps to your <span className="text-gradient">next offer</span>
          </h2>
        </Reveal>
        <div className="relative mt-12 grid gap-5 md:grid-cols-3">
          <div className="absolute left-0 right-0 top-12 hidden h-px bg-gradient-to-r from-transparent via-brand/40 to-transparent md:block" />
          {STEPS.map(({ n, title, text }, i) => (
            <Reveal key={n} delay={i * 150} className="glass relative p-6 text-center">
              <span className="relative mx-auto flex size-12 items-center justify-center rounded-full border border-brand/40 bg-background font-mono text-sm font-bold text-brand shadow-[0_0_24px_-4px_hsl(var(--brand)/0.6)]">
                {n}
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <Reveal className="glass relative overflow-hidden px-6 py-14 text-center sm:px-12">
          <div className="absolute -top-24 left-1/2 h-48 w-2/3 -translate-x-1/2 rounded-full bg-brand-2/30 blur-3xl" />
          <h2 className="relative font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Your next interview starts <span className="text-gradient">here</span>
          </h2>
          <p className="relative mx-auto mt-4 max-w-lg text-muted-foreground">
            Create a free account and run your first mock interview in under a minute.
          </p>
          <Button asChild size="lg" className="group relative mt-8">
            <Link href="/sign-up">
              Get started free
              <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </Reveal>
      </section>
    </div>
  );
}

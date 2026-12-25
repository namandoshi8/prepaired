import Link from "next/link";
import { ArrowRight } from "lucide-react";

const CONCEPTS = [
  {
    href: "/concepts/a",
    letter: "A",
    name: "The Interview Room",
    mood: "Immersive · dark · calm",
    text: "The landing page is the interview itself: a live video call with a speaking AI interviewer orb, live captions, a call timer and an end-call button. Sells the realism of practicing with a real interviewer.",
    swatches: ["#0b0d12", "#12151c", "#5cc8f0", "#7c8cff", "#3ddc97"],
    preview: "bg-[radial-gradient(circle_at_50%_40%,#5cc8f0_0,#3a4bd8_18%,#12151c_40%,#0b0d12_70%)]",
  },
  {
    href: "/concepts/b",
    letter: "B",
    name: "The Debrief",
    mood: "Editorial · light · human",
    text: "A warm, magazine-style page built around feedback: serif headlines, a marked-up report card with a red-pen note, and before/after answers. Sells improvement and coaching.",
    swatches: ["#f7f4ee", "#14171c", "#2b8fc4", "#ffe27a", "#e8694a"],
    preview: "bg-[linear-gradient(135deg,#f7f4ee_0%,#f7f4ee_55%,#ffe27a_55%,#ffe27a_62%,#f7f4ee_62%)]",
  },
  {
    href: "/concepts/c",
    letter: "C",
    name: "Mission Control",
    mood: "Terminal · HUD · futuristic",
    text: "The interview as a simulation you launch: a typing terminal that generates questions, a radar readiness scan, live telemetry panels and system modules. Sells the AI and the tech.",
    swatches: ["#05080a", "#0a1014", "#7fe7ff", "#ffb547", "#5cf2a0"],
    preview: "bg-[conic-gradient(from_200deg_at_50%_50%,#7fe7ff55,#05080a_30%,#05080a_80%,#ffb54744)]",
  },
];

export default function ConceptsIndex() {
  return (
    <div className="min-h-dvh bg-neutral-950 px-5 pb-32 pt-16 text-neutral-100 [color-scheme:dark]">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-neutral-500">prepAIred · design exploration</p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">Three directions for an AI interviewer</h1>
        <p className="mt-4 max-w-2xl text-neutral-400">
          Each concept is a full, responsive landing page with its own palette, type and animation. Use the bar at the
          bottom to jump between them.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {CONCEPTS.map((c, i) => (
            <Link
              key={c.href}
              href={c.href}
              className="group flex animate-fade-up flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition hover:-translate-y-1 hover:border-white/25"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className={`relative h-44 ${c.preview}`}>
                <span className="absolute left-5 top-5 font-display text-6xl font-bold text-white mix-blend-difference">{c.letter}</span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500">{c.mood}</p>
                <h2 className="mt-2 font-display text-2xl font-semibold">{c.name}</h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-400">{c.text}</p>
                <div className="mt-6 flex items-center justify-between">
                  <span className="flex -space-x-1.5">
                    {c.swatches.map((s) => (
                      <span key={s} className="size-6 rounded-full ring-2 ring-neutral-950" style={{ background: s }} />
                    ))}
                  </span>
                  <span className="flex items-center gap-1 text-sm font-medium text-neutral-300 group-hover:text-white">
                    Open <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

import { Suspense } from "react";
import { CheckCircle2 } from "lucide-react";
import AuthForm from "./AuthForm";

const POINTS = [
  "Questions generated for your exact role",
  "Speak your answers, get rated instantly",
  "Ideal answers to compare against",
];

// Shared layout for the sign-in and sign-up pages.
export default function AuthShell({ mode }) {
  return (
    <section className="mx-auto grid min-h-[100dvh] max-w-6xl items-center gap-12 px-5 pb-12 pt-28 lg:grid-cols-2">
      <div className="hidden animate-fade-up lg:block">
        <span className="eyebrow">Welcome to prepAIred</span>
        <h1 className="mt-6 font-display text-5xl font-bold leading-tight tracking-tight">
          Your personal <br />
          <span className="text-gradient">AI interview</span> coach
        </h1>
        <ul className="mt-8 space-y-4">
          {POINTS.map((p, i) => (
            <li
              key={p}
              className="flex animate-fade-up items-center gap-3 text-muted-foreground"
              style={{ animationDelay: `${150 + i * 100}ms` }}
            >
              <CheckCircle2 className="size-5 shrink-0 text-brand" />
              {p}
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto w-full max-w-md animate-fade-up" style={{ animationDelay: "100ms" }}>
        <Suspense>
          <AuthForm mode={mode} />
        </Suspense>
      </div>
    </section>
  );
}

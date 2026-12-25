"use client";

import { Suspense } from "react";
import Link from "next/link";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { useAuthForm } from "@/hooks/useInterview";
import { Highlight, InkButton, Kicker, Line, Paper, serif, Shell } from "./ui";

function Form({ mode, base }) {
  const { isSignUp, state, formAction, pending, redirectTo } = useAuthForm(mode, `${base}/dashboard`);
  return (
    <Paper className="-rotate-[0.6deg] p-8 sm:p-10">
      <Kicker>{isSignUp ? "New student" : "Returning student"}</Kicker>
      <h1 className={`${serif.className} mt-2 text-4xl`}>{isSignUp ? "Open your practice journal" : "Welcome back"}</h1>
      <form action={formAction} className="mt-8 flex flex-col gap-6">
        <input type="hidden" name="redirectTo" value={redirectTo} />
        {isSignUp && <Line label="Your name" name="name" autoComplete="name" placeholder="Ada Lovelace" defaultValue={state?.name} required />}
        <Line label="Email" name="email" type="email" autoComplete="email" placeholder="you@example.com" defaultValue={state?.email} required />
        <Line
          label="Password"
          name="password"
          type="password"
          autoComplete={isSignUp ? "new-password" : "current-password"}
          placeholder={isSignUp ? "at least 8 characters" : "••••••••"}
          minLength={isSignUp ? 8 : undefined}
          required
        />
        {state?.error && <p role="alert" className={`${serif.className} text-xl italic text-[#e8694a]`}>{state.error}</p>}
        <InkButton type="submit" disabled={pending} className="mt-2 self-start">
          {pending ? <><Loader2 className="animate-spin" /> One moment...</> : <>{isSignUp ? "Create my account" : "Sign in"} <ArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></>}
        </InkButton>
      </form>
      <p className="mt-8 text-sm text-[#5b6270]">
        {isSignUp ? "Already have a journal? " : "First time here? "}
        <Link href={`${base}/${isSignUp ? "sign-in" : "sign-up"}`} className="text-[#14171c] underline decoration-[#2b8fc4] decoration-2 underline-offset-4">
          {isSignUp ? "Sign in" : "Create an account"}
        </Link>
      </p>
    </Paper>
  );
}

export default function Auth({ base, mode }) {
  return (
    <Shell base={base}>
      <section className="grid min-h-[70dvh] items-center gap-16 py-8 lg:grid-cols-2">
        <div className="hidden animate-fade-up lg:block">
          <Kicker>A note before you start</Kicker>
          <p className={`${serif.className} mt-6 text-6xl leading-[1.02]`}>
            Every great answer <br />was once a <Highlight>rough draft.</Highlight>
          </p>
          <p className="mt-6 max-w-sm leading-relaxed text-[#5b6270]">
            Your journal keeps every practice interview, every rating and every note, so you can see yourself improve.
          </p>
        </div>
        <div className="mx-auto w-full max-w-md animate-fade-up [animation-delay:150ms]">
          <Suspense><Form mode={mode} base={base} /></Suspense>
        </div>
      </section>
    </Shell>
  );
}

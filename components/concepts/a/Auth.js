"use client";

import { Suspense } from "react";
import Link from "next/link";
import { AlertCircle, ArrowRight, Loader2 } from "lucide-react";
import { useAuthForm } from "@/hooks/useInterview";
import { Bars, Field, Orb, Panel, PrimaryButton, Shell } from "./ui";

function Form({ mode, base }) {
  const { isSignUp, state, formAction, pending, redirectTo } = useAuthForm(mode, `${base}/dashboard`);
  return (
    <Panel className="w-full p-7 sm:p-9">
      <h1 className="font-display text-2xl font-bold sm:text-3xl">{isSignUp ? "Create your account" : "Welcome back"}</h1>
      <p className="mt-2 text-sm text-white/50">{isSignUp ? "Your interviewer is ready when you are." : "Sign in to rejoin your interview lobby."}</p>
      <form action={formAction} className="mt-8 flex flex-col gap-5">
        <input type="hidden" name="redirectTo" value={redirectTo} />
        {isSignUp && <Field label="Name" name="name" autoComplete="name" placeholder="Ada Lovelace" defaultValue={state?.name} required />}
        <Field label="Email" name="email" type="email" autoComplete="email" placeholder="you@example.com" defaultValue={state?.email} required />
        <Field
          label="Password"
          name="password"
          type="password"
          autoComplete={isSignUp ? "new-password" : "current-password"}
          placeholder={isSignUp ? "At least 8 characters" : "••••••••"}
          minLength={isSignUp ? 8 : undefined}
          required
        />
        {state?.error && (
          <p role="alert" className="flex items-center gap-2 rounded-2xl bg-[#ff5a5f]/10 px-4 py-3 text-sm text-[#ff8a8d]">
            <AlertCircle className="size-4 shrink-0" /> {state.error}
          </p>
        )}
        <PrimaryButton type="submit" disabled={pending} className="mt-1 py-3.5">
          {pending ? <><Loader2 className="animate-spin" /> Connecting...</> : <>{isSignUp ? "Create account" : "Sign in"} <ArrowRight className="transition-transform group-hover:translate-x-1" /></>}
        </PrimaryButton>
      </form>
      <p className="mt-6 text-center text-sm text-white/50">
        {isSignUp ? "Already have an account? " : "New here? "}
        <Link href={`${base}/${isSignUp ? "sign-in" : "sign-up"}`} className="font-semibold text-[#5cc8f0] hover:underline">
          {isSignUp ? "Sign in" : "Create an account"}
        </Link>
      </p>
    </Panel>
  );
}

export default function Auth({ base, mode }) {
  return (
    <Shell base={base}>
      <section className="grid min-h-[70dvh] items-center gap-12 py-8 lg:grid-cols-2">
        <div className="hidden animate-fade-up flex-col items-center text-center lg:flex">
          <Orb />
          <p className="mt-6 flex items-center gap-2 text-white/70">prepAIred Interviewer <Bars /></p>
          <p className="mt-3 max-w-sm font-display text-3xl font-bold leading-tight">
            “Hi! I&apos;ll be your interviewer today. Sign in whenever you&apos;re ready.”
          </p>
        </div>
        <div className="mx-auto w-full max-w-md animate-fade-up [animation-delay:120ms]">
          <Suspense>
            <Form mode={mode} base={base} />
          </Suspense>
        </div>
      </section>
    </Shell>
  );
}

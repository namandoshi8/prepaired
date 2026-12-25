"use client";

import { Suspense } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { useAuthForm } from "@/hooks/useInterview";
import { C, Cmd, Flag, Heading, Panel, Shell } from "./ui";

function Form({ mode, base }) {
  const { isSignUp, state, formAction, pending, redirectTo } = useAuthForm(mode, `${base}/dashboard`);
  return (
    <Panel label={isSignUp ? "register_operator" : "authenticate"} right={<span style={{ color: C.green }}>● secure</span>} className="p-7">
      <p className="text-sm" style={{ color: C.dim }}>
        $ prepaired {isSignUp ? "register" : "login"} <span className="animate-blink" style={{ color: C.line }}>▊</span>
      </p>
      <form action={formAction} className="mt-6 flex flex-col gap-5">
        <input type="hidden" name="redirectTo" value={redirectTo} />
        {isSignUp && <Flag name="name" label="Operator name" autoComplete="name" placeholder="Ada Lovelace" defaultValue={state?.name} required />}
        <Flag name="email" type="email" label="Email" autoComplete="email" placeholder="you@example.com" defaultValue={state?.email} required />
        <Flag
          name="password"
          type="password"
          label="Passphrase"
          autoComplete={isSignUp ? "new-password" : "current-password"}
          placeholder={isSignUp ? "min 8 chars" : "••••••••"}
          minLength={isSignUp ? 8 : undefined}
          required
        />
        {state?.error && <p role="alert" className="text-sm" style={{ color: C.red }}>✗ ERROR: {state.error}</p>}
        <Cmd type="submit" disabled={pending} className="mt-1 py-3.5">
          {pending ? <><Loader2 className="animate-spin" /> Authenticating...</> : <>{">"} {isSignUp ? "Create operator" : "Access granted? Enter"}</>}
        </Cmd>
      </form>
      <p className="mt-6 text-xs" style={{ color: C.dim }}>
        {isSignUp ? "Existing operator? " : "No credentials? "}
        <Link href={`${base}/${isSignUp ? "sign-in" : "sign-up"}`} className="underline underline-offset-4" style={{ color: C.line }}>
          {isSignUp ? "log in" : "register"}
        </Link>
      </p>
    </Panel>
  );
}

export default function Auth({ base, mode }) {
  return (
    <Shell base={base} status="AWAITING AUTHENTICATION">
      <section className="grid min-h-[70dvh] items-center gap-12 py-8 lg:grid-cols-2">
        <div className="hidden animate-fade-up lg:block">
          <Heading kicker="access control">Identify yourself, <span style={{ color: C.line, textShadow: `0 0 24px ${C.line}88` }}>operator.</span></Heading>
          <ul className="mt-8 space-y-2 text-sm" style={{ color: C.dim }}>
            {["question_engine ....... READY", "voice_capture ......... READY", "feedback_core ......... READY", "answer_archive ........ READY"].map((l, i) => (
              <li key={l} className="animate-fade-up" style={{ animationDelay: `${200 + i * 120}ms` }}>
                <span style={{ color: C.green }}>✓</span> {l}
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-auto w-full max-w-md animate-fade-up [animation-delay:120ms]">
          <Suspense><Form mode={mode} base={base} /></Suspense>
        </div>
      </section>
    </Shell>
  );
}

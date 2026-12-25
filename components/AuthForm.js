"use client";

import { useActionState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AlertCircle, ArrowRight, Loader2 } from "lucide-react";
import { signIn, signUp } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function AuthForm({ mode }) {
  const isSignUp = mode === "sign-up";
  const [state, formAction, pending] = useActionState(isSignUp ? signUp : signIn, {});
  const redirectTo = useSearchParams().get("redirectTo") ?? "/dashboard";

  return (
    <div className="glow-card p-7 hover:translate-y-0 sm:p-9">
      <h2 className="font-display text-2xl font-bold sm:text-3xl">
        {isSignUp ? "Create your account" : "Welcome back"}
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        {isSignUp ? "Start practicing in under a minute." : "Sign in to continue your practice."}
      </p>

      <form action={formAction} className="mt-8 flex flex-col gap-5">
        <input type="hidden" name="redirectTo" value={redirectTo} />
        {isSignUp && (
          <label className="flex flex-col gap-2 text-sm font-medium">
            Name
            <Input name="name" autoComplete="name" placeholder="Ada Lovelace" defaultValue={state?.name} required />
          </label>
        )}
        <label className="flex flex-col gap-2 text-sm font-medium">
          Email
          <Input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            defaultValue={state?.email}
            required
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium">
          Password
          <Input
            name="password"
            type="password"
            autoComplete={isSignUp ? "new-password" : "current-password"}
            placeholder={isSignUp ? "At least 8 characters" : "••••••••"}
            minLength={isSignUp ? 8 : undefined}
            required
          />
        </label>

        {state?.error && (
          <p
            className="flex animate-in fade-in slide-in-from-top-1 items-center gap-2 rounded-xl border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive"
            role="alert"
          >
            <AlertCircle className="size-4 shrink-0" />
            {state.error}
          </p>
        )}

        <Button type="submit" size="lg" disabled={pending} className="group mt-1">
          {pending ? (
            <>
              <Loader2 className="animate-spin" />
              {isSignUp ? "Creating account..." : "Signing in..."}
            </>
          ) : (
            <>
              {isSignUp ? "Create account" : "Sign in"}
              <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </>
          )}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        {isSignUp ? "Already have an account? " : "Don't have an account? "}
        <Link
          className="font-semibold text-brand hover:underline"
          href={isSignUp ? `/sign-in${redirectTo !== "/dashboard" ? `?redirectTo=${encodeURIComponent(redirectTo)}` : ""}` : `/sign-up${redirectTo !== "/dashboard" ? `?redirectTo=${encodeURIComponent(redirectTo)}` : ""}`}
        >
          {isSignUp ? "Sign in" : "Sign up"}
        </Link>
      </p>
    </div>
  );
}

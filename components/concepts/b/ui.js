"use client";

import Link from "next/link";
import { Instrument_Serif } from "next/font/google";
import { useAuth } from "@/components/AuthProvider";
import { signOut } from "@/app/actions/auth";
import { cn } from "@/lib/utils";
import { CappedAI, Wordmark } from "@/components/brand/Logo";

/* Concept B — "The Debrief": editorial, warm, paper & ink. */

export const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"] });

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.5 0 0 0 0 0.45 0 0 0 0 0.4 0 0 0 0.25 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export function Shell({ base, nav = [], children, full = false }) {
  const { user } = useAuth();
  return (
    <div className="min-h-dvh overflow-x-clip bg-[#f7f4ee] text-[#14171c] [color-scheme:light]">
      <div aria-hidden className="pointer-events-none fixed inset-0 opacity-[0.35] mix-blend-multiply" style={{ backgroundImage: GRAIN }} />
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-6">
        <Link href={base || "/"} aria-label="prepAIred home" className="flex items-center gap-2.5">
          <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-[#14171c] sm:size-11">
            <CappedAI className="size-[82%]" cap="#f7f4ee" />
          </span>
          <Wordmark className="text-[24px] sm:text-[26px]" />
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-[#5b6270] md:flex">
          {nav.map(([href, label]) => (
            <a key={href} href={href} className="hover:text-[#14171c]">{label}</a>
          ))}
          {user && <Link href={`${base}/dashboard`} className="hover:text-[#14171c]">Journal</Link>}
        </nav>
        {user ? (
          <div className="flex items-center gap-4 text-sm">
            <span className={`${serif.className} hidden text-lg italic sm:inline`}>{user.name}</span>
            <form action={signOut}>
              <input type="hidden" name="redirectTo" value={`${base}/sign-in`} />
              <button className="underline decoration-[#14171c]/30 underline-offset-4 hover:decoration-[#14171c]">Sign out</button>
            </form>
          </div>
        ) : (
          <Link href={`${base}/sign-in`} className="text-sm underline decoration-[#14171c]/30 underline-offset-4 hover:decoration-[#14171c]">Sign in</Link>
        )}
      </header>
      <main className={cn("relative", !full && "mx-auto max-w-6xl px-5")}>{children}</main>
      <footer className="relative mt-20 border-t border-[#14171c]/10 px-5 py-8 pb-24 text-center text-sm text-[#5b6270]">
        © {new Date().getFullYear()} prepAIred · Naman Doshi
      </footer>
    </div>
  );
}

export function Kicker({ children, className = "" }) {
  return <p className={cn("text-[11px] uppercase tracking-[0.3em] text-[#5b6270]", className)}>{children}</p>;
}

export function Paper({ className = "", children, ...props }) {
  return (
    <div className={cn("rounded-sm border border-[#14171c]/10 bg-[#fffdf8] shadow-[0_20px_50px_-30px_rgb(20_23_28/0.35)]", className)} {...props}>
      {children}
    </div>
  );
}

export function InkButton({ as: Tag = "button", className = "", children, ...props }) {
  return (
    <Tag
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-full bg-[#14171c] px-7 py-3.5 text-[#f7f4ee] transition hover:bg-[#2b8fc4] disabled:pointer-events-none disabled:opacity-60 [&_svg]:size-4",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function LineButton({ as: Tag = "button", className = "", children, ...props }) {
  return (
    <Tag
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full border border-[#14171c]/20 px-6 py-3 text-sm transition hover:border-[#14171c] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

// Underlined "form on paper" field
export function Line({ label, textarea, className = "", ...props }) {
  const Tag = textarea ? "textarea" : "input";
  return (
    <label className={cn("flex flex-col gap-1", className)}>
      <span className="text-[11px] uppercase tracking-[0.25em] text-[#5b6270]">{label}</span>
      <Tag
        className={cn(
          `${serif.className} w-full border-b border-[#14171c]/25 bg-transparent py-2 text-2xl outline-none transition placeholder:text-[#14171c]/25 focus:border-[#2b8fc4]`,
          textarea && "min-h-[96px] resize-none text-xl leading-snug"
        )}
        {...props}
      />
    </label>
  );
}

export function Dots({ value }) {
  const n = Math.round(Number(value) || 0);
  return (
    <span className="flex gap-1" aria-label={`${value} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={cn("size-2 rounded-full", i < n ? "bg-[#2b8fc4]" : "bg-[#14171c]/15")} />
      ))}
    </span>
  );
}

export function Grade({ value, className = "" }) {
  const r = Number(value);
  const tone = r >= 4 ? "bg-[#2f9e6e]/10 text-[#2f9e6e]" : r >= 3 ? "bg-[#d9961a]/10 text-[#b37a10]" : "bg-[#e8694a]/10 text-[#c4512f]";
  return <span className={cn("shrink-0 rounded-full px-3 py-1 text-sm font-semibold", tone, className)}>{value}/5</span>;
}

export function Highlight({ children, delay = 400 }) {
  return (
    <span className="relative inline-block italic">
      <span className="absolute inset-x-[-4px] bottom-[0.12em] h-[0.38em] origin-left animate-grow-x rounded-sm bg-[#ffe27a]" style={{ animationDelay: `${delay}ms` }} />
      <span className="relative">{children}</span>
    </span>
  );
}

export const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

// look of the shared camera/mic permission dialog (components/CallPermissionDialog.js)
export const permissionTheme = {
  overlay: "bg-[#14171c]/40 text-[#14171c] [color-scheme:light]",
  panel: "rounded-sm bg-[#fbf9f4] shadow-[0_40px_80px_-30px_rgb(20_23_28/0.6)]",
  title: `${serif.className} text-4xl leading-tight`,
  muted: "text-[#5b6270]",
  step: "border-b border-[#14171c]/10 !rounded-none !px-0",
  icon: "border border-[#14171c]/15 text-[#2b8fc4]",
  ok: "text-[#2f8f5b]",
  bad: "text-[#c2412d]",
  warn: "border-l-2 border-[#e8694a] bg-[#e8694a]/[0.08]",
  warnIcon: "text-[#c4512f]",
  privacy: "border-l-2 border-[#2b8fc4] bg-[#2b8fc4]/[0.06]",
  privacyIcon: "text-[#2b8fc4]",
  primary: "rounded-full bg-[#14171c] px-7 py-3.5 text-[#f7f4ee] transition hover:bg-[#2b8fc4]",
  secondary: "rounded-full border border-[#14171c]/20 px-4 py-2 text-sm transition hover:border-[#14171c]",
  link: "text-sm text-[#5b6270] underline underline-offset-4 hover:text-[#14171c]",
};

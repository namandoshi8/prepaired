"use client";

import Image from "next/image";
import Link from "next/link";
import { JetBrains_Mono } from "next/font/google";
import { useAuth } from "@/components/AuthProvider";
import { signOut } from "@/app/actions/auth";
import { cn } from "@/lib/utils";

/* Concept C — "Mission Control": terminal / HUD. */

export const mono = JetBrains_Mono({ subsets: ["latin"] });
export const C = { bg: "#05080a", panel: "#0a1014", line: "#7fe7ff", amber: "#ffb547", green: "#5cf2a0", red: "#ff5c7a", dim: "#8aa3ab" };

export function Shell({ base, nav = [], children, status = "ALL SYSTEMS NOMINAL" }) {
  const { user } = useAuth();
  return (
    <div className={`${mono.className} min-h-dvh overflow-x-clip text-[#d7eef4] [color-scheme:dark]`} style={{ background: C.bg }}>
      <div aria-hidden className="pointer-events-none fixed inset-0 z-50 opacity-[0.07]" style={{ backgroundImage: "repeating-linear-gradient(0deg, #fff 0 1px, transparent 1px 3px)" }} />
      <div aria-hidden className="pointer-events-none fixed inset-0">
        <div className="absolute right-[-10%] top-[-10%] h-[60vmax] w-[60vmax] rounded-full blur-[140px]" style={{ background: `${C.line}14` }} />
        <div className="absolute bottom-[-20%] left-[-10%] h-[50vmax] w-[50vmax] rounded-full blur-[140px]" style={{ background: `${C.amber}0d` }} />
      </div>

      <div className="relative border-b text-[11px]" style={{ borderColor: `${C.line}1f`, color: `${C.line}99` }}>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2">
          <span className="flex items-center gap-2"><span className="size-1.5 animate-pulse rounded-full" style={{ background: C.green }} /> {status}</span>
          <span className="hidden truncate sm:inline">{user ? `OPERATOR: ${user.email.toUpperCase()}` : "INTERVIEW SIMULATOR v2.0"}</span>
          <span>UPTIME 24/7</span>
        </div>
      </div>

      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5">
        <Link href={base || "/"}><Image src="/prep2.png" alt="prepAIred" width={120} height={48} className="h-8 w-auto" /></Link>
        <nav className="hidden items-center gap-8 text-xs uppercase tracking-[0.2em] md:flex" style={{ color: C.dim }}>
          {nav.map(([href, label]) => <a key={href} href={href} className="hover:text-white">{label}</a>)}
          {user && <Link href={`${base}/dashboard`} className="hover:text-white">Command center</Link>}
        </nav>
        {user ? (
          <form action={signOut}>
            <input type="hidden" name="redirectTo" value={`${base}/sign-in`} />
            <button className="border px-4 py-2 text-xs uppercase tracking-[0.2em] transition hover:bg-white/5" style={{ borderColor: `${C.red}66`, color: C.red }}>Log out</button>
          </form>
        ) : (
          <Link href={`${base}/sign-in`} className="border px-4 py-2 text-xs uppercase tracking-[0.2em] transition hover:bg-white/5" style={{ borderColor: `${C.line}55`, color: C.line }}>Log in</Link>
        )}
      </header>
      <main className="relative z-10 mx-auto max-w-6xl px-5">{children}</main>
      <footer className="relative mt-20 border-t px-5 py-8 pb-24 text-center text-[11px] uppercase tracking-[0.2em]" style={{ borderColor: `${C.line}1f`, color: "#5b7178" }}>
        © {new Date().getFullYear()} prepAIred · Naman Doshi · end of transmission
      </footer>
    </div>
  );
}

export function Brackets({ color = C.line }) {
  return ["left-0 top-0 border-l border-t", "right-0 top-0 border-r border-t", "bottom-0 left-0 border-b border-l", "bottom-0 right-0 border-b border-r"].map((c) => (
    <span key={c} className={`pointer-events-none absolute size-3 ${c}`} style={{ borderColor: color }} />
  ));
}

export function Panel({ label, right, className = "", children, bracket = C.line, style, ...props }) {
  return (
    <div className={cn("relative p-5", className)} style={{ background: `${C.panel}dd`, ...style }} {...props}>
      <Brackets color={bracket} />
      {(label || right) && (
        <div className="mb-3 flex items-center justify-between gap-3 text-[10px] uppercase tracking-[0.25em]" style={{ color: `${C.line}99` }}>
          <span>{label}</span>
          {right}
        </div>
      )}
      {children}
    </div>
  );
}

export function Cmd({ as: Tag = "button", tone = "line", solid = true, className = "", children, style, ...props }) {
  const color = C[tone];
  return (
    <Tag
      className={cn("inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-[0.15em] transition hover:brightness-110 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4", !solid && "hover:bg-white/5", className)}
      style={solid ? { background: color, color: "#000", boxShadow: `0 0 30px -8px ${color}`, ...style } : { border: `1px solid ${color}55`, color, ...style }}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function Flag({ name, label, textarea, className = "", ...props }) {
  const Tag = textarea ? "textarea" : "input";
  return (
    <label className={cn("block", className)}>
      <span className="text-[11px] uppercase tracking-[0.2em]" style={{ color: C.dim }}>{label}</span>
      <span className="mt-2 flex items-start gap-2 border px-3 py-2.5 focus-within:shadow-[0_0_20px_-6px_#7fe7ff]" style={{ borderColor: `${C.line}33`, background: "#00000055" }}>
        <span className="shrink-0 pt-px text-sm" style={{ color: C.amber }}>--{name}</span>
        <Tag className={cn("w-full bg-transparent text-sm text-white outline-none placeholder:text-white/25", textarea && "min-h-[84px] resize-none")} name={name} {...props} />
      </span>
    </label>
  );
}

export function Rating({ value }) {
  const r = Number(value);
  const color = r >= 4 ? C.green : r >= 3 ? C.amber : C.red;
  return <span className="shrink-0 px-2 py-0.5 text-xs font-bold" style={{ color, border: `1px solid ${color}66` }}>{value}/5</span>;
}

export function Heading({ kicker, children }) {
  return (
    <div>
      {kicker && <p className="text-xs uppercase tracking-[0.3em]" style={{ color: C.amber }}>{">"} {kicker}</p>}
      <h1 className="mt-3 font-display text-3xl font-bold uppercase leading-tight tracking-tight text-white sm:text-4xl">{children}</h1>
    </div>
  );
}

export const glow = (t) => ({ color: C.line, textShadow: `0 0 24px ${C.line}88` });

// look of the shared camera/mic permission dialog (components/CallPermissionDialog.js)
export const permissionTheme = {
  root: mono.className,
  overlay: "bg-black/85 text-[#d7eef4] [color-scheme:dark]",
  panel: "border border-[#7fe7ff]/30 bg-[#0a1014] shadow-[0_0_60px_-20px_#7fe7ff]",
  title: "text-lg font-bold uppercase tracking-[0.2em] text-[#7fe7ff]",
  muted: "text-[#8aa3ab]",
  step: "border border-[#7fe7ff]/15 bg-black/30",
  icon: "!rounded-none border border-[#7fe7ff]/30 text-[#7fe7ff]",
  ok: "text-[#5cf2a0] uppercase tracking-widest",
  bad: "text-[#ff5c7a] uppercase tracking-widest",
  warn: "border border-[#ffb547]/40 bg-[#ffb547]/[0.06]",
  warnIcon: "text-[#ffb547]",
  privacy: "border border-[#5cf2a0]/30 bg-[#5cf2a0]/[0.05]",
  privacyIcon: "text-[#5cf2a0]",
  primary: "bg-[#ffb547] px-5 py-3 text-xs font-bold uppercase tracking-[0.15em] text-black shadow-[0_0_30px_-8px_#ffb547] transition hover:brightness-110",
  secondary: "border border-[#7fe7ff]/40 px-3 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#7fe7ff] transition hover:bg-white/5",
  link: "text-xs uppercase tracking-[0.15em] text-[#8aa3ab] hover:text-white",
};

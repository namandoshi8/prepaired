"use client";

import Image from "next/image";
import Link from "next/link";
import { LogOut } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { signOut } from "@/app/actions/auth";
import { cn } from "@/lib/utils";

/* Concept A — "The Interview Room": shared frame + building blocks. */

export const A = { bg: "#0b0d12", panel: "#12151c", sky: "#5cc8f0", indigo: "#7c8cff", ice: "#b0e0f0", red: "#ff5a5f", green: "#3ddc97", amber: "#ffbf5a" };

export function Shell({ base, nav = [], children, wide = false }) {
  const { user } = useAuth();
  return (
    <div className="min-h-dvh overflow-x-clip bg-[#0b0d12] text-[#e8ecf2] [color-scheme:dark]">
      <div aria-hidden className="pointer-events-none fixed inset-0">
        <div className="absolute left-1/2 top-[-20%] h-[70vmax] w-[70vmax] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,#2a3b6b_0%,transparent_60%)] opacity-60" />
      </div>
      <header className="relative z-20 mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5">
        <Link href={base || "/"} className="flex items-center gap-2">
          <Image src="/prep2.png" alt="prepAIred" width={120} height={48} className="h-8 w-auto" />
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-white/60 md:flex">
          {nav.map(([href, label]) => (
            <a key={href} href={href} className="hover:text-white">{label}</a>
          ))}
          {user && <Link href={`${base}/dashboard`} className="hover:text-white">Lobby</Link>}
        </nav>
        {user ? (
          <div className="flex items-center gap-2">
            <Link href={`${base}/dashboard`} className="flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-[#5cc8f0] to-[#7c8cff] text-sm font-bold text-[#06121a]" title={user.email}>
              {(user.name || user.email).charAt(0).toUpperCase()}
            </Link>
            <form action={signOut}>
              <input type="hidden" name="redirectTo" value={`${base}/sign-in`} />
              <button className="flex items-center gap-2 rounded-full border border-white/15 px-3 py-2 text-sm hover:bg-white/5 sm:px-4">
                <LogOut className="size-4" /> <span className="hidden sm:inline">Leave</span>
              </button>
            </form>
          </div>
        ) : (
          <Link href={`${base}/sign-in`} className="rounded-full border border-white/15 px-4 py-2 text-sm hover:bg-white/5">Sign in</Link>
        )}
      </header>
      <main className={cn("relative z-10 mx-auto px-5", wide ? "max-w-7xl" : "max-w-6xl")}>{children}</main>
      <footer className="relative z-10 mt-20 border-t border-white/[0.06] px-5 py-8 pb-24 text-center text-sm text-white/40">
        © {new Date().getFullYear()} prepAIred · Naman Doshi
      </footer>
    </div>
  );
}

export function Orb({ size = "lg", speaking = true }) {
  const outer = size === "lg" ? "size-40 sm:size-48" : size === "md" ? "size-28" : "size-16";
  const inner = size === "lg" ? "size-28 sm:size-32" : size === "md" ? "size-20" : "size-10";
  return (
    <div className={cn("relative flex shrink-0 items-center justify-center", outer)}>
      {speaking && [0, 0.9, 1.8].map((d) => (
        <span key={d} className="absolute inset-0 animate-ripple rounded-full border border-[#5cc8f0]/40" style={{ animationDelay: `${d}s` }} />
      ))}
      <span className="absolute inset-[12%] animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,#5cc8f0,#7c8cff,#b0e0f0,#5cc8f0)] opacity-70 blur-xl" />
      <span className={cn("relative animate-breathe rounded-full bg-[radial-gradient(circle_at_30%_30%,#e6f7ff,#5cc8f0_45%,#3a4bd8_100%)] shadow-[0_0_80px_-10px_#5cc8f0]", inner)} />
    </div>
  );
}

export function Bars({ n = 5, color = "bg-[#5cc8f0]", className = "" }) {
  return (
    <span className={cn("flex h-4 items-center gap-[3px]", className)}>
      {Array.from({ length: n }).map((_, i) => (
        <span key={i} className={cn("h-full w-[3px] origin-center animate-wave rounded-full", color)} style={{ animationDelay: `${i * 130}ms` }} />
      ))}
    </span>
  );
}

export function Panel({ className = "", children, ...props }) {
  return (
    <div className={cn("rounded-3xl border border-white/[0.08] bg-[#12151c]/90 backdrop-blur", className)} {...props}>
      {children}
    </div>
  );
}

export function PrimaryButton({ as: Tag = "button", className = "", children, ...props }) {
  return (
    <Tag
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-full bg-[#5cc8f0] px-6 py-3 font-semibold text-[#06121a] shadow-[0_0_40px_-8px_#5cc8f0] transition hover:brightness-110 disabled:pointer-events-none disabled:opacity-60 [&_svg]:size-4",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function GhostButton({ as: Tag = "button", className = "", children, ...props }) {
  return (
    <Tag
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm text-white/80 transition hover:bg-white/5 hover:text-white disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function Field({ label, textarea, className = "", ...props }) {
  const Tag = textarea ? "textarea" : "input";
  return (
    <label className={cn("flex flex-col gap-2 text-sm text-white/70", className)}>
      {label}
      <Tag
        className={cn(
          "w-full rounded-2xl border border-white/10 bg-black/30 px-4 text-base text-white outline-none transition placeholder:text-white/30 focus:border-[#5cc8f0]/60 focus:ring-4 focus:ring-[#5cc8f0]/15",
          textarea ? "min-h-[110px] py-3" : "h-12"
        )}
        {...props}
      />
    </label>
  );
}

export function Score({ value, className = "" }) {
  const r = Number(value);
  const tone = r >= 4 ? "bg-[#3ddc97]/15 text-[#7ff0bd]" : r >= 3 ? "bg-[#ffbf5a]/15 text-[#ffd48a]" : "bg-[#ff5a5f]/15 text-[#ff8a8d]";
  return <span className={cn("shrink-0 rounded-full px-3 py-1 font-mono text-sm font-bold", tone, className)}>{value}/5</span>;
}

export function Skeleton({ className = "" }) {
  return <div className={cn("animate-pulse rounded-2xl bg-white/[0.06]", className)} />;
}

// look of the shared camera/mic permission dialog (components/CallPermissionDialog.js)
export const permissionTheme = {
  overlay: "bg-black/80 text-[#e8ecf2] [color-scheme:dark]",
  panel: "rounded-3xl border border-white/[0.08] bg-[#12151c] shadow-[0_40px_120px_-30px_#5cc8f055]",
  title: "font-display text-2xl font-bold tracking-tight",
  muted: "text-white/55",
  step: "rounded-2xl border border-white/[0.08] bg-white/[0.03]",
  icon: "bg-[#5cc8f0]/10 text-[#5cc8f0]",
  ok: "text-[#3ddc97]",
  bad: "text-[#ff8a8d]",
  warn: "rounded-2xl border border-[#ffbf5a]/30 bg-[#ffbf5a]/[0.08] text-white/85",
  warnIcon: "text-[#ffbf5a]",
  privacy: "rounded-2xl bg-[#3ddc97]/[0.08] text-white/80",
  privacyIcon: "text-[#3ddc97]",
  primary: "rounded-full bg-[#5cc8f0] px-6 py-3 font-semibold text-[#06121a] shadow-[0_0_40px_-8px_#5cc8f0] transition hover:brightness-110",
  secondary: "rounded-full border border-white/15 px-4 py-2 text-sm text-white/85 transition hover:bg-white/5",
  link: "text-sm text-white/50 hover:text-white",
};

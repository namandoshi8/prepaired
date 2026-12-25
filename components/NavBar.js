"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogOut, Menu, X } from "lucide-react";
import { useAuth } from "./AuthProvider";
import { signOut } from "@/app/actions/auth";
import { Button } from "./ui/button";
import ThemeToggle from "./ThemeToggle";
import PaletteSwitcher from "./PaletteSwitcher";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
];

function NavBar() {
  const { user } = useAuth();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href) =>
    href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`);
  const initial = (user?.name || user?.email || "?").charAt(0).toUpperCase();

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5">
      <nav
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between rounded-full border px-4 py-2 transition-all duration-500 sm:px-6",
          scrolled || open
            ? "border-foreground/10 bg-background/70 shadow-[0_8px_40px_-12px_hsl(var(--glass-shadow))] backdrop-blur-xl"
            : "border-transparent bg-transparent",
        )}
      >
        <Link
          href="/"
          className="flex items-center"
          aria-label="prepAIred home"
        >
          <Image
            src="/prep2.png"
            alt="prepAIred"
            width={150}
            height={60}
            priority
            className="h-9 w-auto drop-shadow-[0_2px_4px_rgb(0_0_0/0.35)] dark:drop-shadow-[0_0_12px_hsl(var(--brand)/0.5)]"
          />
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  isActive(href)
                    ? "bg-foreground/10 text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {label}
                {isActive(href) && (
                  <span className="absolute inset-x-4 -bottom-px h-px bg-gradient-to-r from-transparent via-brand to-transparent" />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <PaletteSwitcher />
          <ThemeToggle />
          {user ? (
            <>
              <span
                className="flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-brand to-brand-2 font-display text-sm font-bold text-primary-foreground ring-2 ring-foreground/10"
                title={user.email}
              >
                {initial}
              </span>
              <form action={signOut}>
                <Button type="submit" variant="outline" size="sm">
                  <LogOut /> Sign out
                </Button>
              </form>
            </>
          ) : (
            <Button asChild size="sm">
              <Link href="/sign-in">Sign in</Link>
            </Button>
          )}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="rounded-full p-2 text-foreground hover:bg-foreground/10"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="glass mx-auto mt-2 max-w-6xl !bg-background/95 animate-in fade-in slide-in-from-top-2 p-3 duration-300 md:hidden">
          <ul className="flex flex-col gap-1">
            {LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={cn(
                    "block rounded-xl px-4 py-3 font-medium",
                    isActive(href)
                      ? "bg-foreground/10 text-brand"
                      : "text-muted-foreground",
                  )}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex items-center justify-between border-t border-foreground/10 px-1 pt-3">
            <span className="text-sm text-muted-foreground">Color palette</span>
            <PaletteSwitcher />
          </div>
          <div className="mt-3 border-t border-foreground/10 pt-3">
            {user ? (
              <div className="flex items-center justify-between gap-3 px-1">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand to-brand-2 font-display text-sm font-bold text-primary-foreground">
                    {initial}
                  </span>
                  <span className="truncate text-sm text-muted-foreground">
                    {user.email}
                  </span>
                </div>
                <form action={signOut}>
                  <Button type="submit" variant="outline" size="sm">
                    <LogOut /> Sign out
                  </Button>
                </form>
              </div>
            ) : (
              <Button asChild className="w-full">
                <Link href="/sign-in">Sign in</Link>
              </Button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export default NavBar;

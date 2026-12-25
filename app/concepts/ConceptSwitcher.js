"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";

const ITEMS = [
  { id: "a", title: "The Interview Room" },
  { id: "b", title: "The Debrief" },
  { id: "c", title: "Mission Control" },
];

// Floating pill to jump between design concepts. Keeps you on the same screen
// (e.g. A's dashboard -> B's dashboard).
export default function ConceptSwitcher() {
  const path = usePathname();
  const m = path.match(/^\/concepts\/([abc])(\/.*)?$/);
  const current = m?.[1];
  const rest = m?.[2] ?? "";

  return (
    <nav
      aria-label="Design concepts"
      className="fixed bottom-4 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-1 rounded-full border border-black/10 bg-white/85 p-1 text-sm text-neutral-900 shadow-[0_10px_40px_-10px_rgb(0_0_0/0.5)] backdrop-blur-xl"
    >
      <Link
        href="/concepts"
        title="All concepts"
        className={cn("flex size-9 items-center justify-center rounded-full hover:bg-black/5", path === "/concepts" && "bg-neutral-900 text-white hover:bg-neutral-900")}
      >
        <LayoutGrid className="size-4" />
      </Link>
      {ITEMS.map(({ id, title }) => (
        <Link
          key={id}
          href={`/concepts/${id}${rest}`}
          title={title}
          className={cn("flex h-9 items-center rounded-full px-4 font-semibold uppercase transition-colors", current === id ? "bg-neutral-900 text-white" : "hover:bg-black/5")}
        >
          {id}
          <span className="ml-2 hidden font-normal normal-case opacity-70 lg:inline">{title}</span>
        </Link>
      ))}
      <Link href={rest.startsWith("/dashboard") || rest.startsWith("/sign") ? rest : "/"} className="hidden h-9 items-center rounded-full px-4 text-neutral-500 hover:bg-black/5 md:flex">
        Main site ↗
      </Link>
    </nav>
  );
}

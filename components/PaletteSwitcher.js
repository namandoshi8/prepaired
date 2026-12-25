"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export const PALETTES = [
  { id: "v1", name: "Emerald", swatch: "linear-gradient(135deg,#10b981,#14b8a6)" },
  { id: "v2", name: "Sky (logo)", swatch: "linear-gradient(135deg,#60b0e0,#b0e0f0)" },
  { id: "v3", name: "Sky + Coral", swatch: "linear-gradient(135deg,#60b0e0,#f87060)" },
];
export const DEFAULT_PALETTE = "v2";
const STORAGE_KEY = "palette";

// Runs before the page paints (see app/layout.js) so there's no color flash.
export const paletteScript = `try{var p=localStorage.getItem("${STORAGE_KEY}");document.documentElement.dataset.palette=${JSON.stringify(
  PALETTES.map((p) => p.id)
)}.indexOf(p)>-1?p:"${DEFAULT_PALETTE}"}catch(e){document.documentElement.dataset.palette="${DEFAULT_PALETTE}"}`;

export default function PaletteSwitcher({ className }) {
  const [current, setCurrent] = useState(null);
  useEffect(() => setCurrent(document.documentElement.dataset.palette || DEFAULT_PALETTE), []);

  const choose = (id) => {
    document.documentElement.dataset.palette = id;
    try {
      localStorage.setItem(STORAGE_KEY, id);
    } catch {}
    setCurrent(id);
  };

  return (
    <div
      role="radiogroup"
      aria-label="Color palette"
      className={cn("flex items-center gap-1 rounded-full border border-foreground/10 bg-foreground/5 p-1", className)}
    >
      {PALETTES.map(({ id, name, swatch }) => (
        <button
          key={id}
          type="button"
          role="radio"
          aria-checked={current === id}
          aria-label={`${id}: ${name}`}
          title={`${id}: ${name}`}
          onClick={() => choose(id)}
          className={cn(
            "size-6 rounded-full ring-offset-2 ring-offset-background transition-all hover:scale-110",
            current === id ? "ring-2 ring-brand" : "opacity-70 hover:opacity-100"
          )}
          style={{ background: swatch }}
        />
      ))}
    </div>
  );
}

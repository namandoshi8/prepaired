import { Poppins } from "next/font/google";
import { cn } from "@/lib/utils";

/* prepAIred brand marks, in the Debrief colours (ink, coral, paper).
   - Wordmark: italic "prepAIred" with a coral swoosh (the site logo).
   - CappedAI: "AI" with a graduation cap on the I (icon / favicon).
   The favicon and app-icon PNGs in public/brand/ are renders of CappedAI
   on an ink tile; re-render them if you change the drawing. */

const poppins = Poppins({ subsets: ["latin"], weight: "800", style: ["normal", "italic"] });

export const BRAND = { ink: "#14171c", coral: "#e8694a", paper: "#f7f4ee" };

export function Wordmark({ className = "", ink = BRAND.ink, accent = BRAND.coral }) {
  return (
    <span
      role="img"
      aria-label="prepAIred"
      className={cn(poppins.className, "inline-flex flex-col items-stretch text-[26px] italic leading-none tracking-[-0.03em]", className)}
      style={{ color: ink }}
    >
      <span aria-hidden className="whitespace-nowrap pr-[0.08em]">
        prep<span style={{ color: accent }}>AI</span>red
      </span>
      <svg aria-hidden viewBox="0 0 200 20" preserveAspectRatio="none" className="mt-[0.06em] h-[0.3em] w-full">
        <path d="M14 16 C60 4 130 2 196 6 C140 8 70 12 10 20 Z" fill={accent} />
      </svg>
    </span>
  );
}

export function CappedAI({ className = "", ink = BRAND.ink, accent = BRAND.coral, cap }) {
  const capColor = cap ?? ink;
  return (
    <svg viewBox="0 0 100 100" role="img" aria-label="prepAIred" className={className}>
      <text
        x="44"
        y="85"
        textAnchor="middle"
        fontSize="72"
        fontWeight="800"
        letterSpacing="-2"
        fill={accent}
        style={{ fontFamily: poppins.style.fontFamily }}
      >
        AI
      </text>
      <g transform="translate(0 10)">
      <path d="M70 4 L92 11.04 L70 18.08 L48 11.04 Z" fill={capColor} />
      <path d="M58.56 13.5 V20.54 C58.56 25.12 81.44 25.12 81.44 20.54 V13.5 L70 18.08 Z" fill={capColor} />
      <path d="M70 11.04 L87.6 12.8 V23" fill="none" stroke={accent} strokeWidth="1.82" strokeLinecap="round" />
      <path d="M85.36 22.3 h4.48 l0.98 6.3 h-6.44 Z" fill={accent} />
      </g>
    </svg>
  );
}

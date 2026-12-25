import QuestionNote from "./QuestionNote";
import { cn } from "@/lib/utils";

function Questions({ questions, activeQuestion, onSelect }) {
  const current = questions?.[activeQuestion];

  return (
    <div className="glass flex animate-fade-up flex-col p-5 sm:p-6" style={{ animationDelay: "100ms" }}>
      <div className="flex flex-wrap gap-2">
        {questions?.length
          ? questions.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => onSelect?.(index)}
                className={cn(
                  "rounded-full border px-4 py-1.5 font-mono text-xs transition-all duration-300",
                  activeQuestion === index
                    ? "border-transparent bg-gradient-to-r from-brand to-brand-2 font-bold text-primary-foreground shadow-[0_0_20px_-4px_hsl(var(--brand)/0.8)]"
                    : "border-foreground/10 bg-foreground/5 text-muted-foreground hover:border-brand/40 hover:text-foreground"
                )}
              >
                Q{index + 1}
              </button>
            ))
          : Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className="h-7 w-12 animate-pulse rounded-full bg-foreground/10" />
            ))}
      </div>

      <div className="mt-6 min-h-[96px]">
        {current ? (
          <p key={activeQuestion} className="animate-in fade-in slide-in-from-bottom-2 text-lg leading-relaxed duration-500 sm:text-xl">
            {current.question}
          </p>
        ) : (
          <div className="space-y-3">
            <div className="h-5 w-full animate-pulse rounded-full bg-foreground/10" />
            <div className="h-5 w-3/4 animate-pulse rounded-full bg-foreground/10" />
          </div>
        )}
      </div>

      <QuestionNote />
    </div>
  );
}

export default Questions;

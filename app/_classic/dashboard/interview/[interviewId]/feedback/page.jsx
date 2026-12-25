"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ChevronDown, LayoutDashboard, MessageSquareText, RotateCcw, Sparkles, Target, Trophy } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { getFeedback as fetchFeedback } from "@/app/actions/interviews";
import { cn } from "@/lib/utils";

// Color for a rating out of 5.
function ratingTone(rating) {
  const r = Number(rating);
  if (r >= 4) return { text: "text-success", ring: "hsl(var(--success))", border: "border-success/40" };
  if (r >= 3) return { text: "text-warning", ring: "hsl(var(--warning))", border: "border-warning/40" };
  return { text: "text-alert", ring: "hsl(var(--alert))", border: "border-alert/40" };
}

function ScoreRing({ score }) {
  const pct = Math.max(0, Math.min(100, (score / 5) * 100));
  const tone = ratingTone(score);
  return (
    <div
      className="relative flex size-32 shrink-0 items-center justify-center rounded-full transition-all duration-1000 sm:size-36"
      style={{
        background: `conic-gradient(${tone.ring} ${pct}%, hsl(var(--border)) ${pct}% 100%)`,
        boxShadow: `0 0 50px -10px ${tone.ring}`,
      }}
    >
      <div className="flex size-[calc(100%-14px)] flex-col items-center justify-center rounded-full bg-background">
        <span className={cn("font-display text-4xl font-bold", tone.text)}>{score.toFixed(1)}</span>
        <span className="font-mono text-xs text-muted-foreground">out of 5</span>
      </div>
    </div>
  );
}

function Feedback() {
  const { interviewId } = useParams();
  const [feedbackData, setFeedbackData] = useState(null);

  useEffect(() => {
    fetchFeedback(interviewId)
      .then(setFeedbackData)
      .catch((err) => {
        console.error(err);
        setFeedbackData([]);
      });
  }, [interviewId]);

  const ratings = (feedbackData ?? []).map((f) => Number(f.rating)).filter((n) => !Number.isNaN(n));
  const average = ratings.length ? ratings.reduce((a, b) => a + b, 0) / ratings.length : 0;

  return (
    <div>
      {feedbackData === null ? (
        <div className="glass h-48 animate-pulse" />
      ) : feedbackData.length === 0 ? (
        <div className="glass flex animate-fade-up flex-col items-center px-6 py-14 text-center">
          <MessageSquareText className="size-10 text-muted-foreground" />
          <h1 className="mt-4 font-display text-2xl font-bold">No feedback yet</h1>
          <p className="mt-2 max-w-md text-muted-foreground">
            No answers were saved for this interview. Answer and save your questions to get a report.
          </p>
          <Button asChild className="mt-6">
            <Link href={`/dashboard/interview/${interviewId}/start`}>
              <RotateCcw /> Take the interview
            </Link>
          </Button>
        </div>
      ) : (
        <>
          <section className="glass relative flex animate-fade-up flex-col items-center gap-8 overflow-hidden p-6 text-center sm:p-10 md:flex-row md:text-left">
            <div className="absolute -right-20 -top-20 size-64 rounded-full bg-brand-2/20 blur-3xl" />
            <ScoreRing score={average} />
            <div className="relative">
              <span className="eyebrow">
                <Trophy className="size-3.5" /> Interview complete
              </span>
              <h1 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                <span className="text-gradient">Congratulations!</span>
              </h1>
              <p className="mt-2 text-muted-foreground">
                You answered {feedbackData.length} {feedbackData.length === 1 ? "question" : "questions"}. Expand each one
                below to see your rating, feedback and the ideal answer.
              </p>
            </div>
          </section>

          <div className="mt-8 space-y-3">
            {feedbackData.map((item, index) => {
              const tone = ratingTone(item.rating);
              return (
                <Collapsible
                  key={item.id ?? index}
                  className="glass group/item animate-fade-up overflow-hidden"
                  style={{ animationDelay: `${100 + index * 80}ms` }}
                >
                  <CollapsibleTrigger className="flex w-full items-center gap-4 p-4 text-left transition-colors hover:bg-foreground/[0.03] sm:p-5">
                    <span className="font-mono text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
                    <span className="flex-1 font-medium">{item.question}</span>
                    <span className={cn("shrink-0 rounded-full border px-3 py-1 font-mono text-xs font-bold", tone.text, tone.border)}>
                      {item.rating}/5
                    </span>
                    <ChevronDown className="size-5 shrink-0 text-muted-foreground transition-transform duration-300 group-data-[state=open]/item:rotate-180" />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="data-[state=open]:animate-in data-[state=open]:fade-in data-[state=open]:slide-in-from-top-1">
                    <div className="grid gap-3 border-t border-foreground/10 p-4 sm:p-5 md:grid-cols-3">
                      {[
                        { Icon: MessageSquareText, title: "Your answer", body: item.userAnswer || "No answer provided", cls: "border-warning/20 bg-warning/[0.05] text-warning" },
                        { Icon: Sparkles, title: "Ideal answer", body: item.correctAnswer, cls: "border-success/20 bg-success/[0.05] text-success" },
                        { Icon: Target, title: "Feedback", body: item.feedback, cls: "border-brand/20 bg-brand/[0.05] text-brand" },
                      ].map(({ Icon, title, body, cls }) => (
                        <div key={title} className={cn("rounded-xl border p-4", cls)}>
                          <h3 className="flex items-center gap-2 text-sm font-semibold">
                            <Icon className="size-4" /> {title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-foreground/85">{body}</p>
                        </div>
                      ))}
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              );
            })}
          </div>
        </>
      )}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-end">
        <Button asChild variant="outline">
          <Link href={`/dashboard/interview/${interviewId}/start`}>
            <RotateCcw /> Retake interview
          </Link>
        </Button>
        <Button asChild>
          <Link href="/dashboard">
            <LayoutDashboard /> Go to dashboard
          </Link>
        </Button>
      </div>
    </div>
  );
}

export default Feedback;

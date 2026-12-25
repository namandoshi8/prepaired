import Link from "next/link";
import { BarChart3, Briefcase, CalendarDays, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

function InterviewItem({ interview }) {
  return (
    <article className="glow-card flex h-full flex-col p-5">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-foreground/10 bg-foreground/5 text-brand">
          <Briefcase className="size-5" />
        </span>
        <div className="min-w-0">
          <h3 className="truncate font-display text-lg font-semibold" title={interview.jobPosition}>
            {interview.jobPosition}
          </h3>
          <p className="text-sm text-brand">
            {interview.jobExperience} {Number(interview.jobExperience) === 1 ? "year" : "years"} experience
          </p>
        </div>
      </div>
      <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">{interview.jobDescription}</p>
      <p className="mt-3 flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
        <CalendarDays className="size-3.5" /> {interview.createdAt}
      </p>
      <div className="mt-auto grid grid-cols-2 gap-2 pt-5">
        <Button asChild variant="outline" size="sm">
          <Link href={`/dashboard/interview/${interview.mockId}/feedback`}>
            <BarChart3 /> Feedback
          </Link>
        </Button>
        <Button asChild size="sm">
          <Link href={`/dashboard/interview/${interview.mockId}/start`}>
            <RotateCcw /> Retake
          </Link>
        </Button>
      </div>
    </article>
  );
}

export default InterviewItem;

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import dynamic from "next/dynamic";
import { ChevronLeft, ChevronRight, Flag } from "lucide-react";
import Questions from "@/components/Questions";
import { Button } from "@/components/ui/button";
import { getInterview as fetchInterview } from "@/app/actions/interviews";

// Uses browser-only speech APIs, so render it only in the browser.
const AnswerSection = dynamic(() => import("@/components/AnswerSection"), { ssr: false });

function InterviewPage() {
  const { interviewId } = useParams();
  const [questions, setQuestions] = useState([]);
  const [activeQuestion, setActiveQuestion] = useState(0);

  useEffect(() => {
    fetchInterview(interviewId)
      .then((result) => result && setQuestions(JSON.parse(result.jsonMockResponse)))
      .catch(console.error);
  }, [interviewId]);

  const total = questions.length;
  const progress = total ? ((activeQuestion + 1) / total) * 100 : 0;

  return (
    <div>
      {/* progress bar */}
      <div className="animate-fade-up">
        <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-muted-foreground">
          <span>Interview in progress</span>
          <span>
            {total ? activeQuestion + 1 : "-"} / {total || "-"}
          </span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-foreground/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-brand to-brand-2 shadow-[0_0_12px_hsl(var(--brand))] transition-[width] duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Questions questions={questions} activeQuestion={activeQuestion} onSelect={setActiveQuestion} />
        <AnswerSection questions={questions} activeQuestion={activeQuestion} interiewId={interviewId} />
      </div>

      <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        {activeQuestion > 0 && (
          <Button variant="outline" onClick={() => setActiveQuestion(activeQuestion - 1)}>
            <ChevronLeft /> Previous
          </Button>
        )}
        {activeQuestion < total - 1 && (
          <Button onClick={() => setActiveQuestion(activeQuestion + 1)}>
            Next <ChevronRight />
          </Button>
        )}
        {total > 0 && activeQuestion === total - 1 && (
          <Button asChild className="from-alert to-brand-2">
            <Link href={`/dashboard/interview/${interviewId}/feedback`}>
              <Flag /> End interview
            </Link>
          </Button>
        )}
      </div>
    </div>
  );
}

export default InterviewPage;

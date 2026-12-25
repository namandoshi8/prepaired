"use client";

import { useEffect, useState } from "react";
import { Inbox } from "lucide-react";
import { listInterviews } from "@/app/actions/interviews";
import { useAuth } from "@/components/AuthProvider";
import InterviewItem from "./InterviewItem";

function InterviewList() {
  const { user } = useAuth();
  const [interviewList, setInterviewList] = useState(null);

  useEffect(() => {
    if (!user) return;
    listInterviews()
      .then(setInterviewList)
      .catch((err) => {
        console.error(err);
        setInterviewList([]);
      });
  }, [user]);

  return (
    <section className="mt-14">
      <div className="flex items-end justify-between gap-4">
        <h2 className="font-display text-xl font-semibold sm:text-2xl">Previous interviews</h2>
        {interviewList?.length > 0 && (
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {interviewList.length} total
          </span>
        )}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {interviewList === null &&
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="glass h-[188px] animate-pulse p-5">
              <div className="h-5 w-2/3 rounded-full bg-foreground/10" />
              <div className="mt-4 h-3 w-full rounded-full bg-foreground/5" />
              <div className="mt-2 h-3 w-4/5 rounded-full bg-foreground/5" />
              <div className="mt-10 h-9 w-full rounded-full bg-foreground/5" />
            </div>
          ))}

        {interviewList?.map((interview, i) => (
          <div key={interview.mockId} className="animate-fade-up" style={{ animationDelay: `${Math.min(i, 8) * 70}ms` }}>
            <InterviewItem interview={interview} />
          </div>
        ))}
      </div>

      {interviewList?.length === 0 && (
        <div className="glass mt-5 flex flex-col items-center px-6 py-12 text-center">
          <Inbox className="size-10 text-muted-foreground" />
          <p className="mt-4 font-medium">No interviews yet</p>
          <p className="mt-1 text-sm text-muted-foreground">Create your first one above to get started.</p>
        </div>
      )}
    </section>
  );
}

export default InterviewList;

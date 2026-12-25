"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Webcam from "react-webcam";
import { AlertTriangle, ArrowRight, Briefcase, Clock, FileText, Globe, Lightbulb, ShieldCheck, WebcamIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getInterview as fetchInterview } from "@/app/actions/interviews";
import CallPermissionDialog from "@/components/CallPermissionDialog";
import { SUPPORTED_BROWSERS, UNSUPPORTED_BROWSERS, unsupportedMessage, useSpeechSupport } from "@/hooks/useSpeechSupport";

const TIPS = [
  "We'll ask for your microphone, then your camera. Nothing is recorded: your answers are transcribed live.",
  "You'll answer 5 questions. Answer each one as you would in a real interview.",
  "Get your report with ratings, feedback and ideal answers at the end.",
  "Use a quiet, well-lit space and avoid distractions.",
];

function Interview() {
  const { interviewId } = useParams();
  const [interviewData, setInterviewData] = useState();
  const [isEnabled, setIsEnabled] = useState(false);
  const [asking, setAsking] = useState(false); // permission dialog open
  const support = useSpeechSupport();

  useEffect(() => {
    fetchInterview(interviewId).then(setInterviewData).catch(console.error);
  }, [interviewId]);

  const details = [
    { Icon: Briefcase, label: "Job role / position", value: interviewData?.jobPosition },
    { Icon: FileText, label: "Job description", value: interviewData?.jobDescription },
    {
      Icon: Clock,
      label: "Experience",
      value: interviewData && `${interviewData.jobExperience} years`,
    },
  ];

  return (
    <div>
      <header className="animate-fade-up text-center">
        <span className="eyebrow">Pre-flight check</span>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Let&apos;s get <span className="text-gradient">started</span>
        </h1>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="flex animate-fade-up flex-col gap-6" style={{ animationDelay: "100ms" }}>
          <div className="glass space-y-5 p-6">
            {details.map(({ Icon, label, value }) => (
              <div key={label} className="flex gap-3">
                <Icon className="mt-0.5 size-5 shrink-0 text-brand" />
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">{label}</p>
                  {value ? (
                    <p className="mt-1 break-words">{value}</p>
                  ) : (
                    <div className="mt-2 h-4 w-40 animate-pulse rounded-full bg-foreground/10" />
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="glass border-warning/20 bg-warning/[0.04] p-6">
            <h2 className="flex items-center gap-2 font-semibold text-warning">
              <Lightbulb className="size-5" /> Instructions
            </h2>
            <ol className="mt-4 space-y-3 text-sm text-muted-foreground">
              {TIPS.map((tip, i) => (
                <li key={tip} className="flex gap-3">
                  <span className="font-mono text-warning">{String(i + 1).padStart(2, "0")}</span>
                  {tip}
                </li>
              ))}
            </ol>
            {support.status === "unsupported" && (
              <p role="alert" className="mt-5 flex items-start gap-2 rounded-xl border border-warning/40 bg-warning/10 p-3 text-sm">
                <AlertTriangle className="mt-0.5 size-4 shrink-0 text-warning" />
                {unsupportedMessage(support)}
              </p>
            )}
            <p className="mt-5 flex items-start gap-2 rounded-xl border border-foreground/10 bg-foreground/[0.03] p-3 text-sm">
              <Globe className="mt-0.5 size-4 shrink-0 text-brand" />
              <span>Works in {SUPPORTED_BROWSERS}. Not supported: {UNSUPPORTED_BROWSERS}.</span>
            </p>
            <p className="mt-3 flex items-start gap-2 rounded-xl border border-foreground/10 bg-foreground/[0.03] p-3 text-sm">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-success" />
              We do not store any video recordings. The video is only shown to you during the interview.
            </p>
          </div>
        </div>

        <div className="flex animate-fade-up flex-col gap-4" style={{ animationDelay: "200ms" }}>
          <div className="glass relative flex aspect-video items-center justify-center overflow-hidden p-0 lg:aspect-auto lg:flex-1">
            {isEnabled ? (
              <Webcam
                audio={false}
                onUserMedia={() => setIsEnabled(true)}
                onUserMediaError={() => setIsEnabled(false)}
                mirrored
                className="h-full w-full object-cover"
              />
            ) : (
              <>
                <div className="absolute inset-0 bg-dots opacity-70" />
                <div className="absolute inset-x-0 top-0 h-1/4 animate-scan bg-gradient-to-b from-transparent via-brand/20 to-transparent" />
                <WebcamIcon className="relative size-20 text-brand/70" />
              </>
            )}
          </div>
          {asking && (
            <CallPermissionDialog joinLabel="Done" onClose={() => setAsking(false)} onReady={({ cam }) => { setAsking(false); setIsEnabled(cam); }} />
          )}
          {!isEnabled && (
            <Button variant="outline" onClick={() => setAsking(true)} className="w-full">
              <WebcamIcon /> Enable camera and mic
            </Button>
          )}
        </div>
      </div>

      <div className="mt-8 flex justify-center lg:justify-end">
        <Button asChild size="lg" className="group w-full sm:w-auto">
          <Link href={`/dashboard/interview/${interviewId}/start`}>
            Start interview
            <ArrowRight className="transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </div>
    </div>
  );
}

export default Interview;

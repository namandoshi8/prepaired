"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Webcam from "react-webcam";
import { AlertTriangle, Check, Globe, Mic, PhoneCall, ShieldCheck, Sun, Video, VideoOff } from "lucide-react";
import { SUPPORTED_BROWSERS, UNSUPPORTED_BROWSERS, unsupportedMessage, useSpeechSupport } from "@/hooks/useSpeechSupport";
import { useInterview } from "@/hooks/useInterview";
import CallPermissionDialog from "@/components/CallPermissionDialog";
import { GhostButton, Orb, Panel, PrimaryButton, Shell, Skeleton, permissionTheme } from "./ui";

const CHECKS = [
  { Icon: Video, text: "Camera on, face centered" },
  { Icon: Mic, text: "Microphone allowed in your browser" },
  { Icon: Sun, text: "Quiet, well-lit room" },
];

export default function Setup({ base }) {
  const { interviewId } = useParams();
  const { interview, loading } = useInterview(interviewId);
  const [cam, setCam] = useState(false);
  const [asking, setAsking] = useState(false); // permission dialog open
  const support = useSpeechSupport();
  const badBrowser = support.status === "unsupported";

  return (
    <Shell base={base}>
      {asking && <CallPermissionDialog theme={permissionTheme} joinLabel="Done" onClose={() => setAsking(false)} onReady={({ cam }) => { setAsking(false); setCam(cam); }} />}
      <section className="animate-fade-up pt-6 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#5cc8f0]">Waiting room</p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">Your interviewer will join shortly</h1>
      </section>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <Panel className="relative aspect-video animate-fade-up overflow-hidden p-0 [animation-delay:100ms]">
          {cam ? (
            <Webcam mirrored audio={false} onUserMediaError={() => setCam(false)} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-4 bg-[radial-gradient(ellipse_at_center,#1a2233,transparent_70%)]">
              <VideoOff className="size-10 text-white/30" />
              <GhostButton onClick={() => setAsking(true)}><Video /> Turn on camera</GhostButton>
            </div>
          )}
          <span className="absolute bottom-4 left-4 rounded-lg bg-black/60 px-2 py-1 text-xs text-white/80">You · preview</span>
          <div className="absolute right-4 top-4 hidden items-center gap-3 rounded-2xl bg-black/50 py-2 pl-2 pr-4 backdrop-blur sm:flex">
            <Orb size="sm" speaking={false} />
            <span className="text-sm text-white/80">Interviewer is ready</span>
          </div>
        </Panel>

        <div className="flex animate-fade-up flex-col gap-4 [animation-delay:200ms]">
          <Panel className="p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">The role</p>
            {loading ? (
              <div className="mt-3 space-y-2"><Skeleton className="h-6 w-2/3" /><Skeleton className="h-4 w-full" /></div>
            ) : interview ? (
              <>
                <h2 className="mt-2 font-display text-xl font-bold">{interview.jobPosition}</h2>
                <p className="text-sm text-[#5cc8f0]">{interview.jobExperience} years experience</p>
                <p className="mt-3 line-clamp-3 text-sm text-white/60">{interview.jobDescription}</p>
              </>
            ) : (
              <p className="mt-2 text-white/60">Interview not found.</p>
            )}
          </Panel>
          <Panel className="p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">Before you join</p>
            <ul className="mt-4 space-y-3 text-sm">
              {CHECKS.map(({ Icon, text }) => (
                <li key={text} className="flex items-center gap-3 text-white/80">
                  <span className="flex size-8 items-center justify-center rounded-full bg-white/5 text-[#5cc8f0]"><Icon className="size-4" /></span>
                  {text}
                  <Check className="ml-auto size-4 text-[#3ddc97]" />
                </li>
              ))}
              <li className="flex items-center gap-3 text-white/80">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/5 text-[#5cc8f0]"><Globe className="size-4" /></span>
                {SUPPORTED_BROWSERS}
                {badBrowser ? <AlertTriangle className="ml-auto size-4 shrink-0 text-[#ffbf5a]" /> : <Check className="ml-auto size-4 shrink-0 text-[#3ddc97]" />}
              </li>
            </ul>
            {badBrowser && (
              <p role="alert" className="mt-4 flex items-start gap-2 rounded-2xl border border-[#ffbf5a]/30 bg-[#ffbf5a]/[0.08] p-3 text-xs text-white/85">
                <AlertTriangle className="size-4 shrink-0 text-[#ffbf5a]" /> {unsupportedMessage(support)}
              </p>
            )}
            <p className="mt-3 text-xs text-white/40">Not supported: {UNSUPPORTED_BROWSERS}.</p>
            <p className="mt-5 flex items-start gap-2 rounded-2xl bg-[#3ddc97]/[0.08] p-3 text-xs text-white/70">
              <ShieldCheck className="size-4 shrink-0 text-[#3ddc97]" /> We never store your video. It&apos;s only shown to you.
            </p>
          </Panel>
          <PrimaryButton as={Link} href={`${base}/dashboard/interview/${interviewId}/start`} className="py-4 text-base">
            <PhoneCall /> Join interview
          </PrimaryButton>
        </div>
      </div>
    </Shell>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Webcam from "react-webcam";
import { ArrowUpRight, Camera } from "lucide-react";
import { useInterview } from "@/hooks/useInterview";
import { SUPPORTED_BROWSERS, UNSUPPORTED_BROWSERS, unsupportedMessage, useSpeechSupport } from "@/hooks/useSpeechSupport";
import CallPermissionDialog from "@/components/CallPermissionDialog";
import { InkButton, Kicker, LineButton, Paper, ROMAN, serif, Shell, permissionTheme } from "./ui";

const NOTES = [
  "Find a quiet, well-lit room and sit facing the light.",
  "Allow your camera and microphone when the browser asks.",
  "Use Google Chrome, Microsoft Edge or Safari. Firefox, Brave, Vivaldi, Opera and Arc can't turn your voice into text.",
  "Answer out loud, as you would in the room. Pauses are fine.",
  "After each answer, press save: your coach reviews it on the spot.",
];

export default function Setup({ base }) {
  const { interviewId } = useParams();
  const { interview, loading } = useInterview(interviewId);
  const [cam, setCam] = useState(false);
  const [asking, setAsking] = useState(false); // permission dialog open
  const support = useSpeechSupport();

  return (
    <Shell base={base}>
      {asking && <CallPermissionDialog theme={permissionTheme} joinLabel="Done" onClose={() => setAsking(false)} onReady={({ cam }) => { setAsking(false); setCam(cam); }} />}
      <div className="grid gap-14 pt-6 lg:grid-cols-[1.1fr_1fr]">
        <section className="animate-fade-up">
          <Kicker>Before you begin</Kicker>
          <h1 className={`${serif.className} mt-4 text-5xl leading-[1.02] sm:text-6xl`}>
            {loading ? "…" : interview ? <>Today you&apos;re interviewing for <span className="italic text-[#2b8fc4]">{interview.jobPosition}.</span></> : "We couldn't find this interview."}
          </h1>
          {interview && (
            <p className="mt-6 max-w-lg leading-relaxed text-[#5b6270]">
              {interview.jobExperience} years of experience · {interview.jobDescription}
            </p>
          )}
          <ol className="mt-10 space-y-5">
            {NOTES.map((n, i) => (
              <li key={n} className="grid grid-cols-[48px_1fr] items-baseline">
                <span className={`${serif.className} text-2xl italic text-[#2b8fc4]`}>{ROMAN[i]}.</span>
                <span className="text-lg">{n}</span>
              </li>
            ))}
          </ol>
          {support.status === "unsupported" && (
            <p role="alert" className="mt-8 border-l-2 border-[#e8694a] bg-[#e8694a]/[0.08] py-3 pl-4 pr-3">
              <span className={`${serif.className} block text-2xl italic text-[#c4512f]`}>A note before you start</span>
              {unsupportedMessage(support)}
            </p>
          )}
          <p className={`${serif.className} mt-8 text-xl italic text-[#5b6270]`}>We never store your video. It&apos;s only shown to you.</p>
        </section>

        <section className="animate-fade-up [animation-delay:150ms]">
          {/* polaroid */}
          <div className="mx-auto max-w-sm rotate-[2deg] bg-white p-4 pb-16 shadow-[0_30px_60px_-30px_rgb(20_23_28/0.5)]">
            <div className="relative aspect-[4/5] overflow-hidden bg-[#e9e4d8]">
              {cam ? (
                <Webcam mirrored audio={false} onUserMediaError={() => setCam(false)} className="h-full w-full object-cover" />
              ) : (
                <button onClick={() => setAsking(true)} className="flex h-full w-full flex-col items-center justify-center gap-3 text-[#5b6270] hover:text-[#14171c]">
                  <Camera className="size-8" /> <span className="text-sm">Check your camera</span>
                </button>
              )}
            </div>
            <p className={`${serif.className} mt-4 text-center text-2xl italic`}>you, about to nail it</p>
          </div>
          <Paper className="mt-12 p-7">
            <Kicker>The plan</Kicker>
            <p className={`${serif.className} mt-2 text-3xl`}>Five questions. About ten minutes.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <InkButton as={Link} href={`${base}/dashboard/interview/${interviewId}/start`}>Begin the interview <ArrowUpRight /></InkButton>
              <LineButton as={Link} href={`${base}/dashboard`}>Back to journal</LineButton>
            </div>
          </Paper>
        </section>
      </div>
    </Shell>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Webcam from "react-webcam";
import { useInterview } from "@/hooks/useInterview";
import CallPermissionDialog from "@/components/CallPermissionDialog";
import { SUPPORTED_BROWSERS, UNSUPPORTED_BROWSERS, unsupportedMessage, useSpeechSupport } from "@/hooks/useSpeechSupport";
import { C, Cmd, Heading, Panel, Shell, permissionTheme } from "./ui";

export default function Setup({ base }) {
  const { interviewId } = useParams();
  const { interview, questions, loading } = useInterview(interviewId);
  const [cam, setCam] = useState(false);
  const [asking, setAsking] = useState(false); // permission dialog open
  const support = useSpeechSupport();
  const badBrowser = support.status === "unsupported";

  const checks = [
    ["mission_brief", loading ? "LOADING" : interview ? "LOADED" : "MISSING", loading ? C.amber : interview ? C.green : C.red],
    ["questions", questions.length ? `${questions.length} READY` : "--", questions.length ? C.green : C.amber],
    ["camera_feed", cam ? "ONLINE" : "STANDBY", cam ? C.green : C.amber],
    ["microphone", "ON LAUNCH", C.amber],
    ["browser", support.status === "checking" ? "SCANNING" : badBrowser ? "UNSUPPORTED" : "COMPATIBLE", support.status === "checking" ? C.amber : badBrowser ? C.red : C.green],
    ["video_storage", "DISABLED · PRIVATE", C.green],
  ];

  return (
    <Shell base={base} status="PRE-FLIGHT CHECK">
      {asking && <CallPermissionDialog theme={permissionTheme} joinLabel="Confirm" onClose={() => setAsking(false)} onReady={({ cam }) => { setAsking(false); setCam(cam); }} />}
      <section className="animate-fade-up pt-4">
        <Heading kicker="pre-flight check">
          Mission: <span style={{ color: C.line, textShadow: `0 0 24px ${C.line}88` }}>{interview?.jobPosition ?? "…"}</span>
        </Heading>
      </section>

      <div className="mt-8 grid gap-3 lg:grid-cols-[1.3fr_1fr]">
        <Panel label="camera_feed" right={<span style={{ color: cam ? C.green : C.amber }}>● {cam ? "live" : "standby"}</span>} className="animate-fade-up [animation-delay:100ms]">
          <div className="relative aspect-video overflow-hidden" style={{ background: "#000" }}>
            {cam ? (
              <Webcam mirrored audio={false} onUserMediaError={() => setCam(false)} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-4">
                <span className="absolute inset-x-0 top-0 h-1/4 animate-scan" style={{ background: `linear-gradient(to bottom, transparent, ${C.line}22, transparent)` }} />
                <p className="text-xs uppercase tracking-[0.2em]" style={{ color: C.dim }}>no signal</p>
                <Cmd solid={false} onClick={() => setAsking(true)}>{">"} Activate camera</Cmd>
              </div>
            )}
          </div>
        </Panel>

        <div className="flex animate-fade-up flex-col gap-3 [animation-delay:200ms]">
          <Panel label="systems">
            <ul className="space-y-2.5 text-sm">
              {checks.map(([k, v, color]) => (
                <li key={k} className="flex items-center justify-between gap-3">
                  <span style={{ color: C.dim }}>{k}</span>
                  <span className="text-xs font-bold" style={{ color }}>{v}</span>
                </li>
              ))}
            </ul>
            {badBrowser && (
              <p role="alert" className="mt-4 border p-3 text-xs leading-relaxed" style={{ borderColor: `${C.red}66`, color: C.red }}>
                ✗ {unsupportedMessage(support)}
              </p>
            )}
            <p className="mt-4 text-[11px] leading-relaxed" style={{ color: C.dim }}>
              compatible: {SUPPORTED_BROWSERS.toLowerCase()} · unsupported: {UNSUPPORTED_BROWSERS.toLowerCase()}
            </p>
          </Panel>
          <Panel label="brief">
            <p className="text-sm" style={{ color: C.dim }}>
              exp: <span style={{ color: C.amber }}>{interview?.jobExperience ?? "-"}y</span>
            </p>
            <p className="mt-2 line-clamp-4 text-sm text-white/80">{interview?.jobDescription ?? "…"}</p>
          </Panel>
          <Cmd as={Link} href={`${base}/dashboard/interview/${interviewId}/start`} tone="amber" className="py-4 text-sm">
            {">"} Launch simulation
          </Cmd>
        </div>
      </div>
    </Shell>
  );
}

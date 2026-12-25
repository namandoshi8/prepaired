"use client";

import dynamic from "next/dynamic";

// Live-interview screens use browser-only speech APIs, so render them only in the browser.
const loading = () => <div className="min-h-dvh" />;
export const ALive = dynamic(() => import("./a/Live"), { ssr: false, loading });
export const BLive = dynamic(() => import("./b/Live"), { ssr: false, loading });
export const CLive = dynamic(() => import("./c/Live"), { ssr: false, loading });

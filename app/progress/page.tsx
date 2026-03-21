"use client";

import AgentProgress from "@/components/AgentProgress";
import { Suspense } from "react";

export default function Progress() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background text-white flex items-center justify-center">Loading progress system...</div>}>
      <AgentProgress />
    </Suspense>
  );
}

"use client";

import { useState } from "react";
import { ChannelProfilePanel } from "@/components/ChannelProfilePanel";
import { IdeaGeneratorPanel } from "@/components/IdeaGeneratorPanel";
import { IdeaPipeline } from "@/components/IdeaPipeline";
import { ScriptWorkbench } from "@/components/ScriptWorkbench";
import { SchedulePanel } from "@/components/SchedulePanel";
import { AutomationHighlights } from "@/components/AutomationHighlights";
import { MegaphoneIcon } from "@heroicons/react/24/outline";

export default function Home() {
  const [selectedIdeaId, setSelectedIdeaId] = useState<string | null>(null);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-10">
      <header className="space-y-4">
        <div className="flex items-center gap-3 text-brand-200">
          <MegaphoneIcon className="size-6" />
          <p className="text-sm font-semibold uppercase tracking-[0.4em] text-brand-200/80">
            ShortFuse Automation Suite
          </p>
        </div>
        <h1 className="text-4xl font-semibold text-slate-100 md:text-5xl">
          Ship YouTube Shorts at scale with an automation-first workflow.
        </h1>
        <p className="max-w-2xl text-sm text-slate-400">
          Generate hooks, scripts, b-roll direction, and publishing schedules in minutes. Operate your creator
          pipeline with the same rigor as a SaaS product team.
        </p>
      </header>

      <AutomationHighlights />

      <ChannelProfilePanel />
      <IdeaGeneratorPanel />
      <IdeaPipeline selectedIdeaId={selectedIdeaId} onSelect={setSelectedIdeaId} />
      <ScriptWorkbench selectedIdeaId={selectedIdeaId} />
      <SchedulePanel />
    </main>
  );
}

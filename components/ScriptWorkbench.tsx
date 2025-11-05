"use client";

import { useMemo, useState } from "react";
import { useAutomationStore } from "@/hooks/useAutomationStore";
import { buildScript, scheduleDraft, storyboardScenes } from "@/lib/generators";
import {
  ClipboardDocumentListIcon,
  ClockIcon,
  FilmIcon,
  MusicalNoteIcon,
  ArrowDownOnSquareIcon
} from "@heroicons/react/24/outline";

type Props = {
  selectedIdeaId: string | null;
};

export function ScriptWorkbench({ selectedIdeaId }: Props) {
  const profile = useAutomationStore((state) => state.profile);
  const ideas = useAutomationStore((state) => state.ideas);
  const scripts = useAutomationStore((state) => state.scripts);
  const scenes = useAutomationStore((state) => state.scenes);
  const schedule = useAutomationStore((state) => state.schedule);
  const addScript = useAutomationStore((state) => state.addScript);
  const upsertScenes = useAutomationStore((state) => state.upsertScenes);
  const upsertSchedule = useAutomationStore((state) => state.upsertSchedule);

  const activeIdea = useMemo(() => ideas.find((idea) => idea.id === selectedIdeaId) ?? null, [ideas, selectedIdeaId]);
  const activeScript = useMemo(() => scripts.find((script) => script.ideaId === selectedIdeaId) ?? null, [scripts, selectedIdeaId]);
  const activeScenes = useMemo(() => scenes.filter((scene) => scene.ideaId === selectedIdeaId), [scenes, selectedIdeaId]);
  const activeSchedule = useMemo(
    () => schedule.find((item) => item.ideaId === selectedIdeaId) ?? null,
    [schedule, selectedIdeaId]
  );

  const [notes, setNotes] = useState("");

  if (!activeIdea) {
    return (
      <section className="card p-6 flex items-center justify-center min-h-[26rem] text-slate-500 text-sm">
        Select any idea from the automation pipeline to generate scripts, storyboards, and scheduling automation.
      </section>
    );
  }

  const handleAutoBuild = () => {
    const generatedScript = buildScript(activeIdea, profile);
    addScript(generatedScript);
    const generatedScenes = storyboardScenes(activeIdea);
    upsertScenes(generatedScenes);
    const draftSchedule = scheduleDraft(activeIdea, 2);
    upsertSchedule(draftSchedule);
  };

  return (
    <section className="card p-6 space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="section-title">Automation Workbench</h2>
          <p className="section-subtitle">
            Auto-build hooks, scene scripts, and publishing tasks for <span className="text-brand-200">{activeIdea.title}</span>.
          </p>
        </div>
        <button type="button" className="gap-2" onClick={handleAutoBuild}>
          <ArrowDownOnSquareIcon className="size-4" />
          Generate workflow
        </button>
      </header>

      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-4">
          <section className="bg-slate-900/70 border border-slate-800 rounded-xl p-4 space-y-4">
            <header className="flex items-center gap-2 text-brand-200">
              <ClipboardDocumentListIcon className="size-5" />
              <span className="font-semibold text-sm">Short Script</span>
            </header>
            {activeScript ? (
              <div className="space-y-3 text-sm text-slate-200">
                <p className="font-semibold text-brand-200">Hook</p>
                <p className="bg-slate-900/40 border border-slate-800 rounded-lg p-3">{activeScript.hook}</p>
                <div className="space-y-2">
                  {activeScript.segments.map((segment) => (
                    <div key={segment.id} className="rounded-lg border border-slate-800 bg-slate-900/40 p-3">
                      <div className="flex items-center justify-between text-xs text-slate-400 uppercase">
                        <span>{segment.id.replace(/-/g, " ")}</span>
                        <span>{segment.timestamp}</span>
                      </div>
                      <p className="mt-2 text-slate-200">{segment.text}</p>
                      <p className="mt-2 text-xs text-slate-400">Overlay: {segment.overlay}</p>
                    </div>
                  ))}
                </div>
                <div className="rounded-lg border border-slate-800 bg-slate-900/40 p-3">
                  <p className="font-semibold text-brand-200">Outro</p>
                  <p className="text-slate-200 mt-2">{activeScript.outro}</p>
                  <p className="text-xs text-slate-400 mt-2 flex items-center gap-2">
                    <MusicalNoteIcon className="size-4" />
                    Suggested audio: {activeScript.audioCue}
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-slate-500">
                Generate the automated workflow or craft a manual script here.
              </p>
            )}
          </section>

          <section className="bg-slate-900/70 border border-slate-800 rounded-xl p-4 space-y-4">
            <header className="flex items-center gap-2 text-brand-200">
              <FilmIcon className="size-5" />
              <span className="font-semibold text-sm">Scene Stack</span>
            </header>
            {activeScenes.length > 0 ? (
              <div className="grid gap-3 md:grid-cols-2">
                {activeScenes.map((scene) => (
                  <article key={scene.id} className="rounded-lg border border-slate-800 bg-slate-900/40 p-3 space-y-2">
                    <h3 className="text-sm font-semibold text-slate-200">{scene.title}</h3>
                    <p className="text-xs text-slate-400">Direction: {scene.visualDirection}</p>
                    <p className="text-xs text-slate-400">B-roll: {scene.broll}</p>
                    <p className="text-xs text-slate-500">Captions: {scene.captions}</p>
                  </article>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500">No storyboard yet. Generate to pre-build your A-roll and overlays.</p>
            )}
          </section>
        </div>

        <aside className="space-y-4">
          <section className="bg-slate-900/70 border border-slate-800 rounded-xl p-4 space-y-3">
            <header className="flex items-center gap-2 text-brand-200">
              <ClockIcon className="size-5" />
              <span className="font-semibold text-sm">Publishing Window</span>
            </header>
            {activeSchedule ? (
              <div className="space-y-2 text-sm text-slate-300">
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">Platform</p>
                  <p className="font-semibold">{activeSchedule.platform}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">Go-live</p>
                  <p className="font-semibold">{activeSchedule.publishDate.replace("T", " @ ")}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">Automation checklist</p>
                  <ul className="space-y-1 text-xs">
                    {activeSchedule.checklist.map((item) => (
                      <li key={item} className="bg-slate-900/50 border border-slate-800 rounded px-3 py-2">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <p className="text-sm text-slate-500">Automation will preload a schedule and checklist for you.</p>
            )}
          </section>

          <section className="bg-slate-900/70 border border-slate-800 rounded-xl p-4 space-y-3">
            <header className="text-sm font-semibold text-brand-200">Director Notes</header>
            <textarea
              className="min-h-[140px]"
              placeholder="Drop manual tweaks, hook alternates, or sponsor callouts."
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
            />
            <div className="text-[11px] text-slate-500 leading-relaxed">
              Stored locally. Use this space like a scratchpad while iterating.
            </div>
          </section>

          <section className="bg-slate-900/40 border border-slate-800 rounded-xl p-4 space-y-2 text-xs text-slate-500">
            <p>Automation Tip: Once you move an idea to production, spin up a CapCut template and drop these scenes in order.</p>
            <p>Need variety? Re-run the generator to refresh hooks and overlays.</p>
          </section>
        </aside>
      </div>
    </section>
  );
}

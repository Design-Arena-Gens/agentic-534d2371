"use client";

import { useMemo, type ComponentType, type ComponentProps } from "react";
import { useAutomationStore } from "@/hooks/useAutomationStore";
import { ArrowTrendingUpIcon, CheckCircleIcon, ClockIcon, PlayCircleIcon, TrashIcon } from "@heroicons/react/24/outline";
import clsx from "clsx";

const STATUS_COPY: Record<string, { label: string; icon: ComponentType<ComponentProps<"svg">>; blurb: string }> = {
  backlog: {
    label: "Idea Backlog",
    icon: ClockIcon,
    blurb: "Fresh concept, ready for scripting."
  },
  scripting: {
    label: "Scripting",
    icon: ArrowTrendingUpIcon,
    blurb: "Active script build in progress."
  },
  production: {
    label: "Production",
    icon: PlayCircleIcon,
    blurb: "B-roll, captions, and edit in motion."
  },
  scheduled: {
    label: "Scheduled",
    icon: CheckCircleIcon,
    blurb: "Locked and queued for publish."
  },
  published: {
    label: "Published",
    icon: CheckCircleIcon,
    blurb: "Live on platforms and collecting data."
  }
};

const STATUS_ORDER: Array<keyof typeof STATUS_COPY> = [
  "backlog",
  "scripting",
  "production",
  "scheduled",
  "published"
];

type Props = {
  selectedIdeaId: string | null;
  onSelect: (id: string) => void;
};

export function IdeaPipeline({ selectedIdeaId, onSelect }: Props) {
  const ideas = useAutomationStore((state) => state.ideas);
  const advanceIdea = useAutomationStore((state) => state.advanceIdea);
  const removeIdea = useAutomationStore((state) => state.removeIdea);

  const grouped = useMemo(() => {
    return STATUS_ORDER.reduce<Record<string, typeof ideas>>((acc, status) => {
      acc[status] = ideas.filter((idea) => idea.status === status);
      return acc;
    }, {} as Record<string, typeof ideas>);
  }, [ideas]);

  return (
    <section className="card p-6 space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="section-title">Automation Pipeline</h2>
          <p className="section-subtitle">Track Shorts from ideation to publish-ready assets.</p>
        </div>
      </header>
      <div className="grid gap-4 md:grid-cols-5">
        {STATUS_ORDER.map((status) => {
          const columnIdeas = grouped[status] ?? [];
          const columnMeta = STATUS_COPY[status];
          const Icon = columnMeta.icon;

          return (
            <div key={status} className="bg-slate-900/70 border border-slate-800 rounded-xl p-4 space-y-4">
              <div className="flex items-center gap-2 text-sm text-slate-300">
                <Icon className="size-5 text-brand-300" />
                <span className="font-semibold">{columnMeta.label}</span>
              </div>
              <p className="text-xs text-slate-500 min-h-[2rem]">{columnMeta.blurb}</p>
              <div className="space-y-3">
                {columnIdeas.map((idea) => (
                  <button
                    key={idea.id}
                    type="button"
                    onClick={() => onSelect(idea.id)}
                    className={clsx(
                      "group w-full text-left bg-slate-900/60 border border-slate-800 rounded-lg p-3 space-y-2 transition",
                      selectedIdeaId === idea.id && "border-brand-400 bg-slate-900"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-slate-100 line-clamp-2">{idea.title}</p>
                      <span className="text-[10px] uppercase tracking-wide text-slate-500">
                        {idea.length}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 line-clamp-2">{idea.hook}</p>
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <div className="flex flex-wrap gap-1">
                        {idea.keywords.slice(0, 2).map((keyword) => (
                          <span key={keyword} className="bg-slate-800/80 px-2 py-1 rounded">
                            #{keyword.replace(/\s+/g, "")}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition">
                        <button
                          type="button"
                          className="text-brand-300 hover:text-brand-200"
                          onClick={(event) => {
                            event.stopPropagation();
                            advanceIdea(idea.id);
                          }}
                        >
                          Advance
                        </button>
                        <button
                          type="button"
                          className="text-slate-500 hover:text-rose-400"
                          onClick={(event) => {
                            event.stopPropagation();
                            removeIdea(idea.id);
                          }}
                        >
                          <TrashIcon className="size-4" />
                        </button>
                      </div>
                    </div>
                  </button>
                ))}
                {columnIdeas.length === 0 && (
                  <p className="text-xs text-slate-600 italic">No items yet.</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

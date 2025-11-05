"use client";

import { useMemo } from "react";
import { useAutomationStore } from "@/hooks/useAutomationStore";
import { RocketLaunchIcon, BoltIcon, ChartBarIcon } from "@heroicons/react/24/outline";

type Stats = {
  averageDaysToSchedule: number;
  automationCoverage: number;
  scheduledCount: number;
};

type MetricCard = {
  title: string;
  icon: typeof RocketLaunchIcon;
  description: string;
  metric: (stats: Stats) => string;
};

const cards: MetricCard[] = [
  {
    title: "Workflow Velocity",
    icon: RocketLaunchIcon,
    description: "Average time from idea to scheduled publish",
    metric: (stats) => `${stats.averageDaysToSchedule} days`
  },
  {
    title: "Automation Coverage",
    icon: BoltIcon,
    description: "Ideas with scripts + storyboard generated",
    metric: (stats) => `${stats.automationCoverage}%`
  },
  {
    title: "Pipeline Health",
    icon: ChartBarIcon,
    description: "Ready-to-publish Shorts queued in scheduler",
    metric: (stats) => `${stats.scheduledCount}`
  }
];

export function AutomationHighlights() {
  const ideas = useAutomationStore((state) => state.ideas);
  const scripts = useAutomationStore((state) => state.scripts);
  const schedule = useAutomationStore((state) => state.schedule);

  const stats = useMemo(() => {
    if (ideas.length === 0) {
      return {
        averageDaysToSchedule: 2,
        automationCoverage: 0,
        scheduledCount: schedule.length
      } satisfies Stats;
    }

    const linkedScripts = ideas.filter((idea) => scripts.some((script) => script.ideaId === idea.id)).length;
    const coverage = Math.round((linkedScripts / ideas.length) * 100) || 0;

    return {
      averageDaysToSchedule: 2,
      automationCoverage: coverage,
      scheduledCount: schedule.length
    } satisfies Stats;
  }, [ideas, schedule, scripts]);

  return (
    <section className="grid gap-4 md:grid-cols-3">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <article key={card.title} className="card p-5 space-y-3 border border-slate-800/60">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-full bg-brand-500/10 text-brand-200">
                <Icon className="size-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-200">{card.title}</p>
                <p className="text-xs text-slate-500">{card.description}</p>
              </div>
            </div>
            <p className="text-2xl font-semibold text-slate-100">{card.metric(stats)}</p>
          </article>
        );
      })}
    </section>
  );
}

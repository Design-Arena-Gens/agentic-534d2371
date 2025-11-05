"use client";

import { useMemo } from "react";
import { useAutomationStore } from "@/hooks/useAutomationStore";
import { CalendarIcon, ShareIcon } from "@heroicons/react/24/outline";
import { format, parseISO } from "date-fns";

export function SchedulePanel() {
  const schedule = useAutomationStore((state) => state.schedule);
  const ideas = useAutomationStore((state) => state.ideas);

  const rows = useMemo(() => {
    return schedule
      .map((entry) => {
        const idea = ideas.find((item) => item.id === entry.ideaId);
        if (!idea) return null;
        return {
          id: entry.id,
          title: idea.title,
          status: idea.status,
          publishDate: entry.publishDate,
          checklist: entry.checklist,
          platform: entry.platform
        };
      })
      .filter((value): value is NonNullable<typeof value> => Boolean(value));
  }, [ideas, schedule]);

  return (
    <section className="card p-6 space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="section-title">Publishing Sequencer</h2>
          <p className="section-subtitle">Keep Shorts staged and ready across platforms.</p>
        </div>
        <button type="button" className="gap-2 bg-slate-800 hover:bg-slate-700" disabled>
          <ShareIcon className="size-4" />
          Sync to YouTube
        </button>
      </header>
      <div className="overflow-hidden rounded-xl border border-slate-800">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-900/80 text-xs uppercase text-slate-400">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Platform</th>
              <th className="px-4 py-3">Publish at</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Checklist</th>
            </tr>
          </thead>
          <tbody>
            {rows.length > 0 ? (
              rows.map((row) => (
                <tr key={row.id} className="border-t border-slate-800/80">
                  <td className="px-4 py-3 text-slate-200">
                    <div className="font-semibold line-clamp-2">{row.title}</div>
                    <p className="text-xs text-slate-500 capitalize">{row.status}</p>
                  </td>
                  <td className="px-4 py-3 text-slate-300">{row.platform}</td>
                  <td className="px-4 py-3 text-slate-300 flex items-center gap-2">
                    <CalendarIcon className="size-4 text-brand-300" />
                    {row.publishDate ? format(parseISO(row.publishDate), "eee • MMM d @ p") : "TBD"}
                  </td>
                  <td className="px-4 py-3 text-slate-400 uppercase text-xs">{row.status}</td>
                  <td className="px-4 py-3 text-slate-300">
                    <ul className="space-y-1 text-xs">
                      {row.checklist.map((item) => (
                        <li key={item} className="bg-slate-900/60 border border-slate-800 rounded px-2 py-1">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-sm text-slate-500">
                  No scheduled drops yet. Generate a workflow to preload timelines.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

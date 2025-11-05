"use client";

import { useState } from "react";
import { ideateShorts } from "@/lib/generators";
import { useAutomationStore } from "@/hooks/useAutomationStore";
import { SparklesIcon, PlusIcon } from "@heroicons/react/24/outline";

export function IdeaGeneratorPanel() {
  const profile = useAutomationStore((state) => state.profile);
  const addIdea = useAutomationStore((state) => state.addIdea);
  const [topic, setTopic] = useState("");
  const [quantity, setQuantity] = useState(3);
  const [ideas, setIdeas] = useState(() => ideateShorts(profile, profile.niche, 3));

  const handleGenerate = () => {
    const batch = ideateShorts(profile, topic || profile.niche, quantity);
    setIdeas(batch);
  };

  const handlePushToPipeline = (index: number) => {
    const idea = ideas[index];
    if (!idea) return;
    addIdea(idea);
  };

  return (
    <section className="card p-6 space-y-6">
      <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="section-title">Idea Reactor</h2>
          <p className="section-subtitle">
            Generate Shorts angles aligned with your persona, keywords, and CTA.
          </p>
        </div>
        <div className="flex gap-3">
          <input
            className="w-48"
            type="text"
            placeholder="Topic or pain point"
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
          />
          <select
            value={quantity}
            onChange={(event) => setQuantity(Number(event.target.value))}
          >
            {[3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>
                {n} ideas
              </option>
            ))}
          </select>
          <button type="button" onClick={handleGenerate} className="gap-2">
            <SparklesIcon className="size-4" />
            Remix
          </button>
        </div>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        {ideas.map((idea, index) => (
          <article key={idea.title} className="card border-dashed border border-brand-500/30 p-4 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <h3 className="font-semibold text-slate-100 text-sm">{idea.title}</h3>
                <p className="text-xs uppercase tracking-wide text-brand-200">{idea.angle}</p>
              </div>
              <button
                type="button"
                className="gap-1 bg-slate-800 hover:bg-slate-700"
                onClick={() => handlePushToPipeline(index)}
              >
                <PlusIcon className="size-4" />
                Pipeline
              </button>
            </div>
            <div className="text-sm text-slate-300">
              <p className="font-medium">Pattern interrupt:</p>
              <p>{idea.hook}</p>
            </div>
            <ul className="flex flex-wrap gap-2 text-xs text-slate-400">
              {idea.keywords.map((keyword) => (
                <li key={keyword} className="px-2 py-1 rounded bg-slate-800/80 border border-slate-700/70">
                  #{keyword.replace(/\s+/g, "")}
                </li>
              ))}
            </ul>
            <p className="text-xs text-slate-500">
              Runtime target: <span className="font-semibold text-slate-300">{idea.length}</span>
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

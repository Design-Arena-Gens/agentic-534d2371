"use client";

import { useAutomationStore } from "@/hooks/useAutomationStore";
import { useEffect, useState } from "react";

export function ChannelProfilePanel() {
  const profile = useAutomationStore((state) => state.profile);
  const updateProfile = useAutomationStore((state) => state.updateProfile);
  const [localProfile, setLocalProfile] = useState(profile);

  useEffect(() => {
    setLocalProfile(profile);
  }, [profile]);

  return (
    <section className="card p-6 space-y-6">
      <header className="space-y-1">
        <h2 className="section-title">Channel Operating System</h2>
        <p className="section-subtitle">
          Dial in your Shorts persona so every automation stays on brand.
        </p>
      </header>
      <form
        className="grid gap-4 md:grid-cols-2"
        onSubmit={(event) => {
          event.preventDefault();
          updateProfile(localProfile);
        }}
      >
        <label className="space-y-2">
          <span className="text-xs uppercase tracking-wide text-slate-400">
            Channel name
          </span>
          <input
            value={localProfile.channelName}
            onChange={(event) =>
              setLocalProfile((prev) => ({ ...prev, channelName: event.target.value }))
            }
          />
        </label>
        <label className="space-y-2">
          <span className="text-xs uppercase tracking-wide text-slate-400">Niche</span>
          <input
            value={localProfile.niche}
            onChange={(event) =>
              setLocalProfile((prev) => ({ ...prev, niche: event.target.value }))
            }
          />
        </label>
        <label className="space-y-2">
          <span className="text-xs uppercase tracking-wide text-slate-400">
            Creator persona
          </span>
          <input
            value={localProfile.persona}
            onChange={(event) =>
              setLocalProfile((prev) => ({ ...prev, persona: event.target.value }))
            }
          />
        </label>
        <label className="space-y-2">
          <span className="text-xs uppercase tracking-wide text-slate-400">
            Content objective
          </span>
          <input
            value={localProfile.objective}
            onChange={(event) =>
              setLocalProfile((prev) => ({ ...prev, objective: event.target.value }))
            }
          />
        </label>
        <label className="space-y-2 md:col-span-2">
          <span className="text-xs uppercase tracking-wide text-slate-400">
            Primary call-to-action
          </span>
          <input
            value={localProfile.callToAction}
            onChange={(event) =>
              setLocalProfile((prev) => ({ ...prev, callToAction: event.target.value }))
            }
          />
        </label>
        <div className="md:col-span-2 flex items-center gap-3">
          <button type="submit">Sync persona</button>
          <span className="text-xs text-slate-400">
            Saved instantly — powering ideation, scripting, and scheduling.
          </span>
        </div>
      </form>
    </section>
  );
}

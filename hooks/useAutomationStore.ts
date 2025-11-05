import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

const memoryStorage: Storage = {
  get length() {
    return 0;
  },
  clear: () => undefined,
  getItem: () => null,
  key: () => null,
  removeItem: () => undefined,
  setItem: () => undefined
};
import { formatISO } from "date-fns";
import { nanoid } from "nanoid";

export type ChannelProfile = {
  channelName: string;
  niche: string;
  persona: string;
  objective: string;
  callToAction: string;
};

export type ContentIdea = {
  id: string;
  title: string;
  angle: string;
  hook: string;
  keywords: string[];
  length: "15s" | "30s" | "45s" | "60s";
  status: "backlog" | "scripting" | "production" | "scheduled" | "published";
};

export type ScriptSegment = {
  id: string;
  timestamp: string;
  text: string;
  overlay: string;
};

export type Script = {
  id: string;
  ideaId: string;
  hook: string;
  segments: ScriptSegment[];
  outro: string;
  audioCue: string;
};

export type SceneAsset = {
  id: string;
  ideaId: string;
  title: string;
  visualDirection: string;
  broll: string;
  captions: string;
};

export type ScheduleEntry = {
  id: string;
  ideaId: string;
  publishDate: string;
  platform: "YouTube Shorts" | "Instagram Reels" | "TikTok";
  autoPublish: boolean;
  checklist: string[];
};

export type AutomationState = {
  profile: ChannelProfile;
  ideas: ContentIdea[];
  scripts: Script[];
  scenes: SceneAsset[];
  schedule: ScheduleEntry[];
};

type AutomationStore = AutomationState & {
  updateProfile: (profile: Partial<ChannelProfile>) => void;
  addIdea: (idea: Omit<ContentIdea, "id" | "status">) => ContentIdea;
  advanceIdea: (id: string) => void;
  addScript: (script: Omit<Script, "id">) => Script;
  upsertScenes: (scenes: SceneAsset[]) => void;
  upsertSchedule: (entry: Omit<ScheduleEntry, "id">) => ScheduleEntry;
  removeIdea: (id: string) => void;
};

const defaultProfile: ChannelProfile = {
  channelName: "ShortFuse AI",
  niche: "AI-powered content automation",
  persona: "High-energy, insightful creator",
  objective: "Grow subscribers by delivering snackable automation tips",
  callToAction: "Subscribe for daily automation breakdowns"
};

const ideaStages: ContentIdea["status"][] = [
  "backlog",
  "scripting",
  "production",
  "scheduled",
  "published"
];

export const useAutomationStore = create<AutomationStore>()(
  persist(
    (set, get) => ({
      profile: defaultProfile,
      ideas: [],
      scripts: [],
      scenes: [],
      schedule: [],
      updateProfile: (profile) =>
        set((state) => ({
          profile: {
            ...state.profile,
            ...profile
          }
        })),
      addIdea: (idea) => {
        const freshIdea: ContentIdea = {
          id: nanoid(),
          status: "backlog",
          ...idea
        };
        set((state) => ({ ideas: [freshIdea, ...state.ideas] }));
        return freshIdea;
      },
      advanceIdea: (id) =>
        set((state) => ({
          ideas: state.ideas.map((idea) => {
            if (idea.id !== id) return idea;
            const nextIndex = Math.min(
              ideaStages.indexOf(idea.status) + 1,
              ideaStages.length - 1
            );
            return {
              ...idea,
              status: ideaStages[nextIndex]
            };
          })
        })),
      addScript: (script) => {
        const existing = get().scripts.find((s) => s.ideaId === script.ideaId);
        const enriched: Script = {
          id: existing?.id ?? nanoid(),
          ...script
        };
        set((state) => ({
          scripts: state.scripts.filter((s) => s.ideaId !== script.ideaId).concat(enriched)
        }));
        return enriched;
      },
      upsertScenes: (newScenes) =>
        set((state) => ({
          scenes: state.scenes
            .filter((scene) => scene.ideaId !== newScenes[0]?.ideaId)
            .concat(newScenes)
        })),
      upsertSchedule: (entry) => {
        const existing = get().schedule.find((item) => item.ideaId === entry.ideaId);
        const scheduled: ScheduleEntry = {
          id: existing?.id ?? nanoid(),
          ...entry,
          publishDate: entry.publishDate || formatISO(new Date())
        };
        set((state) => ({
          schedule: state.schedule
            .filter((item) => item.ideaId !== entry.ideaId)
            .concat(scheduled)
        }));
        return scheduled;
      },
      removeIdea: (id) =>
        set((state) => ({
          ideas: state.ideas.filter((idea) => idea.id !== id),
          scripts: state.scripts.filter((script) => script.ideaId !== id),
          scenes: state.scenes.filter((scene) => scene.ideaId !== id),
          schedule: state.schedule.filter((entry) => entry.ideaId !== id)
        }))
    }),
    {
      name: "shortfuse-automation-store",
      storage: createJSONStorage(() => (typeof window === "undefined" ? memoryStorage : localStorage))
    }
  )
);

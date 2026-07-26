import { create } from "zustand";
import { INITIAL_DIARY_ENTRIES } from "@/data/diary";
import type { DiaryDraft, DiaryEntry, RecordsTab } from "@/types";

interface DiaryState {
  entries: DiaryEntry[];
  tab: RecordsTab;
  /** 当前激活的筛选标签，null 表示全部 */
  activeTag: string | null;
  /** 编辑器是否打开 */
  editorOpen: boolean;
  /** 编辑目标，null 表示新建 */
  editingId: string | null;

  setTab: (tab: RecordsTab) => void;
  setActiveTag: (tag: string | null) => void;
  openEditor: (id?: string) => void;
  closeEditor: () => void;
  addDiary: (draft: DiaryDraft) => void;
  updateDiary: (id: string, draft: DiaryDraft) => void;
  deleteDiary: (id: string) => void;
  toggleFeatured: (id: string) => void;
}

function genId(): string {
  return `d${Date.now()}`;
}

export const useDiaryStore = create<DiaryState>((set) => ({
  entries: INITIAL_DIARY_ENTRIES,
  tab: "diary",
  activeTag: null,
  editorOpen: false,
  editingId: null,

  setTab: (tab) => set({ tab }),
  setActiveTag: (tag) =>
    set((s) => ({ activeTag: s.activeTag === tag ? null : tag })),
  openEditor: (id) => set({ editorOpen: true, editingId: id ?? null }),
  closeEditor: () => set({ editorOpen: false, editingId: null }),

  addDiary: (draft) =>
    set((s) => ({
      entries: [
        { ...draft, id: genId(), createdAt: new Date().toISOString() },
        ...s.entries,
      ],
      editorOpen: false,
      editingId: null,
    })),

  updateDiary: (id, draft) =>
    set((s) => ({
      entries: s.entries.map((e) => (e.id === id ? { ...e, ...draft } : e)),
      editorOpen: false,
      editingId: null,
    })),

  deleteDiary: (id) =>
    set((s) => ({
      entries: s.entries.filter((e) => e.id !== id),
      editorOpen: false,
      editingId: null,
    })),

  toggleFeatured: (id) =>
    set((s) => ({
      entries: s.entries.map((e) =>
        e.id === id ? { ...e, featured: !e.featured } : e,
      ),
    })),
}));

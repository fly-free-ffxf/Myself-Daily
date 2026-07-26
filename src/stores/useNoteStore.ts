import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Note, NoteDraft } from "@/types";

interface NoteState {
  notes: Note[];
  editorOpen: boolean;
  editingId: string | null;

  openEditor: (id?: string) => void;
  closeEditor: () => void;
  addNote: (draft: NoteDraft) => void;
  updateNote: (id: string, draft: NoteDraft) => void;
  deleteNote: (id: string) => void;
}

function genId(): string {
  return `n${Date.now()}`;
}

export const useNoteStore = create<NoteState>()(
  persist(
    (set) => ({
      notes: [],
      editorOpen: false,
      editingId: null,

      openEditor: (id) => set({ editorOpen: true, editingId: id ?? null }),
      closeEditor: () => set({ editorOpen: false, editingId: null }),

      addNote: (draft) =>
        set((s) => {
          const now = new Date().toISOString();
          const note: Note = {
            id: genId(),
            title: draft.title.trim() || "无标题笔记",
            content: draft.content,
            createdAt: now,
            updatedAt: now,
          };
          return {
            notes: [note, ...s.notes],
            editorOpen: false,
            editingId: null,
          };
        }),

      updateNote: (id, draft) =>
        set((s) => ({
          notes: s.notes.map((n) =>
            n.id === id
              ? {
                  ...n,
                  title: draft.title.trim() || "无标题笔记",
                  content: draft.content,
                  updatedAt: new Date().toISOString(),
                }
              : n,
          ),
          editorOpen: false,
          editingId: null,
        })),

      deleteNote: (id) =>
        set((s) => ({
          notes: s.notes.filter((n) => n.id !== id),
          editorOpen: false,
          editingId: null,
        })),
    }),
    {
      name: "daily-notes",
      partialize: (s) => ({ notes: s.notes }),
    },
  ),
);

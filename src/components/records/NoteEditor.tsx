import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useNoteStore } from "@/stores/useNoteStore";
import type { NoteDraft } from "@/types";

const EMPTY_DRAFT: NoteDraft = { title: "", content: "" };

export default function NoteEditor() {
  const open = useNoteStore((s) => s.editorOpen);
  const editingId = useNoteStore((s) => s.editingId);
  const notes = useNoteStore((s) => s.notes);
  const closeEditor = useNoteStore((s) => s.closeEditor);
  const addNote = useNoteStore((s) => s.addNote);
  const updateNote = useNoteStore((s) => s.updateNote);

  const [draft, setDraft] = useState<NoteDraft>(EMPTY_DRAFT);

  useEffect(() => {
    if (!open) return;
    if (editingId) {
      const target = notes.find((n) => n.id === editingId);
      if (target) {
        setDraft({ title: target.title, content: target.content });
        return;
      }
    }
    setDraft(EMPTY_DRAFT);
  }, [open, editingId, notes]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeEditor();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, closeEditor]);

  if (!open) return null;

  const isEdit = Boolean(editingId);

  const handleSave = () => {
    if (!draft.title.trim() && !draft.content.trim()) {
      closeEditor();
      return;
    }
    if (isEdit && editingId) {
      updateNote(editingId, draft);
    } else {
      addNote(draft);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[1100] flex items-end lg:items-center justify-center"
      style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
      onClick={closeEditor}
    >
      <div
        className="w-full lg:max-w-lg max-h-[90vh] overflow-y-auto no-scrollbar"
        style={{
          backgroundColor: "var(--color-surface)",
          borderRadius: "var(--radius-lg) var(--radius-lg) 0 0",
          borderTop: "1px solid var(--color-border)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* 头部 */}
        <div
          className="sticky top-0 flex items-center justify-between px-4 py-3 z-10"
          style={{
            backgroundColor: "var(--color-surface)",
            borderBottom: "1px solid var(--color-border)",
          }}
        >
          <h2
            className="text-base font-semibold"
            style={{ color: "var(--color-text)" }}
          >
            {isEdit ? "编辑笔记" : "新建笔记"}
          </h2>
          <button
            type="button"
            onClick={closeEditor}
            className="p-1"
            aria-label="关闭"
          >
            <X
              className="w-5 h-5"
              style={{ color: "var(--color-text-muted)" }}
            />
          </button>
        </div>

        <div className="p-4 flex flex-col gap-4">
          <input
            type="text"
            value={draft.title}
            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
            placeholder="标题"
            className="w-full text-base font-semibold bg-transparent outline-none"
            style={{ color: "var(--color-text)" }}
          />
          <textarea
            value={draft.content}
            onChange={(e) => setDraft({ ...draft, content: e.target.value })}
            placeholder="写点什么……"
            rows={8}
            className="w-full text-sm bg-transparent outline-none resize-none"
            style={{ color: "var(--color-text)" }}
          />
        </div>

        {/* 底部操作 */}
        <div
          className="sticky bottom-0 flex gap-2 px-4 py-3"
          style={{
            backgroundColor: "var(--color-surface)",
            borderTop: "1px solid var(--color-border)",
          }}
        >
          <button
            type="button"
            onClick={closeEditor}
            className="flex-1 py-2.5 text-sm font-medium"
            style={{
              borderRadius: "var(--radius-sm)",
              border: "1px solid var(--color-border)",
              color: "var(--color-text)",
              backgroundColor: "transparent",
            }}
          >
            取消
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="flex-1 py-2.5 text-sm font-medium transition-opacity hover:opacity-90"
            style={{
              borderRadius: "var(--radius-sm)",
              backgroundColor: "var(--color-primary)",
              color: "var(--color-primary-foreground)",
            }}
          >
            保存
          </button>
        </div>
      </div>
    </div>
  );
}

import { useMemo } from "react";
import { Plus, StickyNote, Pencil, Trash2 } from "lucide-react";
import { useNoteStore } from "@/stores/useNoteStore";
import type { Note } from "@/types";

function formatNoteDate(iso: string): string {
  const d = new Date(iso);
  const month = d.getMonth() + 1;
  const day = d.getDate();
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${month}月${day}日 ${hh}:${mm}`;
}

function NoteCard({
  note,
  onEdit,
  onDelete,
}: {
  note: Note;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  const isEdited = note.updatedAt !== note.createdAt;

  return (
    <article
      className="p-4"
      style={{
        backgroundColor: "var(--color-surface)",
        borderRadius: "var(--radius-md)",
        border: "1px solid var(--color-border)",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs" style={{ color: "var(--color-text-muted)" }}>
          {formatNoteDate(note.updatedAt)}
          {isEdited && " · 已编辑"}
        </span>
      </div>

      <h3
        className="text-sm font-semibold mb-1.5"
        style={{ color: "var(--color-text)" }}
      >
        {note.title}
      </h3>

      <p
        className="text-sm whitespace-pre-line mb-2"
        style={{
          color: "var(--color-text)",
          display: "-webkit-box",
          WebkitLineClamp: 4,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}
      >
        {note.content || "（空内容）"}
      </p>

      <div
        className="flex gap-2 pt-2 border-t"
        style={{ borderColor: "var(--color-border)" }}
      >
        <button
          type="button"
          onClick={() => onEdit(note.id)}
          className="flex items-center gap-1 text-xs px-2 py-1 transition-colors"
          style={{ color: "var(--color-text-muted)" }}
        >
          <Pencil className="w-3 h-3" />
          编辑
        </button>
        <button
          type="button"
          onClick={() => onDelete(note.id)}
          className="flex items-center gap-1 text-xs px-2 py-1 transition-colors"
          style={{ color: "var(--danger-700)" }}
        >
          <Trash2 className="w-3 h-3" />
          删除
        </button>
      </div>
    </article>
  );
}

export default function NoteList() {
  const notes = useNoteStore((s) => s.notes);
  const openEditor = useNoteStore((s) => s.openEditor);
  const deleteNote = useNoteStore((s) => s.deleteNote);

  const sorted = useMemo(
    () =>
      [...notes].sort(
        (a, b) =>
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
      ),
    [notes],
  );

  return (
    <section className="pb-6">
      <div className="flex items-center justify-between mb-3">
        <div>
          <p
            className="text-xs"
            style={{ color: "var(--color-text-muted)" }}
          >
            共 {notes.length} 条笔记
          </p>
        </div>
        <button
          type="button"
          onClick={() => openEditor()}
          className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium transition-opacity hover:opacity-90"
          style={{
            backgroundColor: "var(--color-primary)",
            color: "var(--color-primary-foreground)",
            borderRadius: "var(--radius-sm)",
          }}
        >
          <Plus className="w-3.5 h-3.5" />
          新建
        </button>
      </div>

      {sorted.length > 0 ? (
        <div className="flex flex-col gap-3">
          {sorted.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onEdit={(id) => openEditor(id)}
              onDelete={deleteNote}
            />
          ))}
        </div>
      ) : (
        <div
          className="flex flex-col items-center justify-center py-12 text-center"
          style={{
            backgroundColor: "var(--color-surface)",
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--color-border)",
          }}
        >
          <StickyNote
            className="w-8 h-8 mb-2"
            style={{ color: "var(--color-text-muted)" }}
          />
          <p
            className="text-sm font-medium mb-1"
            style={{ color: "var(--color-text)" }}
          >
            还没有笔记
          </p>
          <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>
            点击「新建」记录一条吧
          </p>
        </div>
      )}
    </section>
  );
}

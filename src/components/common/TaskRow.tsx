import { Check, Pencil, Trash2 } from "lucide-react";
import type { Task } from "@/types";

interface TaskRowProps {
  task: Task;
  onToggle: (id: string) => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export default function TaskRow({ task, onToggle, onEdit, onDelete }: TaskRowProps) {
  const { id, title, durationMin, completed, startTime } = task;
  return (
    <div
      className="flex items-center gap-3 py-2.5 w-full text-left transition-opacity"
      style={{ borderBottom: "1px solid var(--color-border)" }}
    >
      <button
        type="button"
        onClick={() => onToggle(id)}
        className="flex items-center gap-3 flex-1 text-left"
      >
        <span
          className="flex items-center justify-center w-5 h-5 rounded-full shrink-0 transition-colors"
          style={
            completed
              ? { backgroundColor: "var(--color-primary)" }
              : { border: "2px solid var(--color-border-strong)" }
          }
          aria-hidden
        >
          {completed && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
        </span>
        <span
          className="text-sm flex-1"
          style={{
            color: completed ? "var(--color-text-muted)" : "var(--color-text)",
            textDecoration: completed ? "line-through" : "none",
          }}
        >
          {startTime && (
            <span className="text-xs mr-1.5" style={{ color: "var(--color-text-muted)" }}>
              {startTime}
            </span>
          )}
          {title}
        </span>
      </button>
      <span
        className="text-xs shrink-0"
        style={{ color: "var(--color-text-muted)" }}
      >
        {durationMin}min
      </span>
      {onEdit && (
        <button
          type="button"
          onClick={() => onEdit(id)}
          className="p-1 shrink-0 transition-colors"
          style={{ color: "var(--color-text-muted)" }}
          aria-label="编辑"
        >
          <Pencil className="w-3 h-3" />
        </button>
      )}
      {onDelete && (
        <button
          type="button"
          onClick={() => onDelete(id)}
          className="p-1 shrink-0 transition-colors"
          style={{ color: "var(--danger-700)" }}
          aria-label="删除"
        >
          <Trash2 className="w-3 h-3" />
        </button>
      )}
    </div>
  );
}

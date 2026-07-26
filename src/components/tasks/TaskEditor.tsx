import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useTaskStore } from "@/stores/useTaskStore";
import type { TaskCategory, TaskDraft, WeekDay } from "@/types";

const WEEK_DAYS: WeekDay[] = [
  "周一",
  "周二",
  "周三",
  "周四",
  "周五",
  "周六",
  "周日",
];
const CATEGORIES: TaskCategory[] = ["申论", "行测", "数据", "其他"];

function emptyDraft(today: WeekDay): TaskDraft {
  return {
    title: "",
    durationMin: 30,
    completed: false,
    day: today,
    category: "其他",
    startTime: undefined,
  };
}

export default function TaskEditor() {
  const open = useTaskStore((s) => s.editorOpen);
  const editingId = useTaskStore((s) => s.editingId);
  const tasks = useTaskStore((s) => s.tasks);
  const today = useTaskStore((s) => s.today);
  const closeEditor = useTaskStore((s) => s.closeEditor);
  const addTask = useTaskStore((s) => s.addTask);
  const updateTask = useTaskStore((s) => s.updateTask);

  const [draft, setDraft] = useState<TaskDraft>(() => emptyDraft(today));

  useEffect(() => {
    if (!open) return;
    if (editingId) {
      const target = tasks.find((t) => t.id === editingId);
      if (target) {
        const { id: _id, ...rest } = target;
        setDraft(rest);
        return;
      }
    }
    setDraft(emptyDraft(today));
  }, [open, editingId, tasks, today]);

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
    if (!draft.title.trim()) {
      closeEditor();
      return;
    }
    const payload: TaskDraft = {
      ...draft,
      title: draft.title.trim(),
      durationMin: Number(draft.durationMin) || 30,
      startTime: draft.startTime?.trim() || undefined,
    };
    if (isEdit && editingId) {
      updateTask(editingId, payload);
    } else {
      addTask(payload);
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
        <div
          className="sticky top-0 flex items-center justify-between px-4 py-3 z-10"
          style={{
            backgroundColor: "var(--color-surface)",
            borderBottom: "1px solid var(--color-border)",
          }}
        >
          <h2 className="text-base font-semibold" style={{ color: "var(--color-text)" }}>
            {isEdit ? "编辑任务" : "新建任务"}
          </h2>
          <button type="button" onClick={closeEditor} className="p-1" aria-label="关闭">
            <X className="w-5 h-5" style={{ color: "var(--color-text-muted)" }} />
          </button>
        </div>

        <div className="p-4 flex flex-col gap-4">
          <input
            type="text"
            value={draft.title}
            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
            placeholder="任务标题，如：行测错题 1h"
            className="w-full text-base font-semibold bg-transparent outline-none"
            style={{ color: "var(--color-text)" }}
          />

          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-xs mb-1.5" style={{ color: "var(--color-text-muted)" }}>
                时长（分钟）
              </p>
              <input
                type="number"
                min={5}
                step={5}
                value={draft.durationMin}
                onChange={(e) =>
                  setDraft({ ...draft, durationMin: Number(e.target.value) })
                }
                className="w-full text-sm px-3 py-2 bg-transparent outline-none"
                style={{
                  color: "var(--color-text)",
                  backgroundColor: "var(--color-surface-muted)",
                  borderRadius: "var(--radius-sm)",
                  border: "1px solid var(--color-border)",
                }}
              />
            </div>
            <div>
              <p className="text-xs mb-1.5" style={{ color: "var(--color-text-muted)" }}>
                开始时间（可选）
              </p>
              <input
                type="time"
                value={draft.startTime ?? ""}
                onChange={(e) =>
                  setDraft({ ...draft, startTime: e.target.value })
                }
                className="w-full text-sm px-3 py-2 bg-transparent outline-none"
                style={{
                  color: "var(--color-text)",
                  backgroundColor: "var(--color-surface-muted)",
                  borderRadius: "var(--radius-sm)",
                  border: "1px solid var(--color-border)",
                }}
              />
            </div>
          </div>

          <div>
            <p className="text-xs mb-1.5" style={{ color: "var(--color-text-muted)" }}>
              星期
            </p>
            <div className="flex gap-1.5 flex-wrap">
              {WEEK_DAYS.map((d) => {
                const active = draft.day === d;
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDraft({ ...draft, day: d })}
                    className="text-xs px-3 py-1.5 transition-colors"
                    style={{
                      borderRadius: "var(--radius-sm)",
                      backgroundColor: active
                        ? "var(--color-primary)"
                        : "var(--color-surface-muted)",
                      color: active
                        ? "var(--color-primary-foreground)"
                        : "var(--color-text)",
                      border: "1px solid var(--color-border)",
                    }}
                  >
                    {d}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs mb-1.5" style={{ color: "var(--color-text-muted)" }}>
              科目
            </p>
            <div className="flex gap-1.5 flex-wrap">
              {CATEGORIES.map((c) => {
                const active = draft.category === c;
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setDraft({ ...draft, category: c })}
                    className="text-xs px-3 py-1.5 transition-colors"
                    style={{
                      borderRadius: "var(--radius-sm)",
                      backgroundColor: active
                        ? "var(--color-primary)"
                        : "var(--color-surface-muted)",
                      color: active
                        ? "var(--color-primary-foreground)"
                        : "var(--color-text)",
                      border: "1px solid var(--color-border)",
                    }}
                  >
                    {c}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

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

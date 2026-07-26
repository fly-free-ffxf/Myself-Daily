import { Plus } from "lucide-react";
import { useTaskStore } from "@/stores/useTaskStore";
import { WEEK_DAYS } from "@/data/mock";
import type { WeekDay } from "@/types";
import TaskRow from "@/components/common/TaskRow";

export default function DayTaskGroup() {
  const tasks = useTaskStore((s) => s.tasks);
  const today = useTaskStore((s) => s.today);
  const toggleTask = useTaskStore((s) => s.toggleTask);
  const deleteTask = useTaskStore((s) => s.deleteTask);
  const openEditor = useTaskStore((s) => s.openEditor);

  return (
    <section className="pb-6">
      <div className="flex items-center justify-between mb-3">
        <h2
          className="text-sm font-semibold"
          style={{ color: "var(--color-text)" }}
        >
          每日任务
        </h2>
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
      <div className="flex flex-col gap-3">
        {WEEK_DAYS.map((day: WeekDay) => {
          const dayTasks = tasks.filter((t) => t.day === day);
          const isToday = day === today;
          return (
            <div
              key={day}
              className="p-4"
              style={{
                backgroundColor: "var(--color-surface)",
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--color-border)",
              }}
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span
                    className="text-sm font-semibold"
                    style={{ color: "var(--color-text)" }}
                  >
                    {day}
                  </span>
                  {isToday && (
                    <span
                      className="text-[10px] px-1.5 py-0.5 rounded"
                      style={{
                        backgroundColor: "var(--color-primary)",
                        color: "var(--color-primary-foreground)",
                      }}
                    >
                      今日
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className="text-xs"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    {dayTasks.filter((t) => t.completed).length}/{dayTasks.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => openEditor(undefined)}
                    className="p-1 transition-colors"
                    style={{ color: "var(--color-text-muted)" }}
                    aria-label={`为${day}添加任务`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <div>
                {dayTasks.map((task) => (
                  <TaskRow
                    key={task.id}
                    task={task}
                    onToggle={toggleTask}
                    onEdit={(id) => openEditor(id)}
                    onDelete={deleteTask}
                  />
                ))}
                {dayTasks.length === 0 && (
                  <p
                    className="py-4 text-center text-xs"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    这天还没有任务
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

import { useTaskStore } from "@/stores/useTaskStore";
import type { Task } from "@/types";

const CATEGORY_COLOR: Record<string, string> = {
  申论: "var(--brand-700)",
  行测: "var(--brand-500)",
  数据: "var(--brand-400)",
  其他: "var(--brand-300)",
};

function sortByTime(a: Task, b: Task): number {
  if (a.startTime && b.startTime) return a.startTime.localeCompare(b.startTime);
  if (a.startTime) return -1;
  if (b.startTime) return 1;
  return 0;
}

export default function Timeline() {
  const tasks = useTaskStore((s) => s.tasks);
  const today = useTaskStore((s) => s.today);

  const todayTasks = tasks
    .filter((t) => t.day === today)
    .sort(sortByTime);

  return (
    <section className="pb-6">
      <div
        className="p-4"
        style={{
          backgroundColor: "var(--color-surface)",
          borderRadius: "var(--radius-md)",
          border: "1px solid var(--color-border)",
        }}
      >
        <h2
          className="text-sm font-semibold mb-3"
          style={{ color: "var(--color-text)" }}
        >
          今日时间线
        </h2>
        {todayTasks.length > 0 ? (
          <div className="flex flex-col gap-2">
            {todayTasks.map((task) => (
              <div key={task.id} className="flex items-center gap-3">
                <span
                  className="text-xs w-12 shrink-0 text-right"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {task.startTime ?? "—"}
                </span>
                <div
                  className="flex-1 h-7 rounded flex items-center px-2"
                  style={{
                    backgroundColor:
                      CATEGORY_COLOR[task.category] ?? "var(--brand-500)",
                    opacity: task.completed ? 0.5 : 1,
                  }}
                >
                  <span
                    className="text-[11px] truncate"
                    style={{
                      color: "var(--color-primary-foreground)",
                      textDecoration: task.completed ? "line-through" : "none",
                    }}
                  >
                    {task.title}
                  </span>
                </div>
                <span
                  className="text-xs w-10 shrink-0"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {task.durationMin}m
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p
            className="py-6 text-center text-sm"
            style={{ color: "var(--color-text-muted)" }}
          >
            今天还没有任务，去任务页安排一下吧
          </p>
        )}
      </div>
    </section>
  );
}

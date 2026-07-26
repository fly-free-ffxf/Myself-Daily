import { useTaskStore } from "@/stores/useTaskStore";

function formatHours(min: number): string {
  const h = Math.floor(min / 60);
  if (h < 1) return `${min}min`;
  return `${h}h`;
}

export default function QuickStats() {
  const tasks = useTaskStore((s) => s.tasks);
  const today = useTaskStore((s) => s.today);

  const todayTasks = tasks.filter((t) => t.day === today);
  const weekDoneMin = tasks
    .filter((t) => t.completed)
    .reduce((sum, t) => sum + t.durationMin, 0);
  const todayRemainingMin = todayTasks
    .filter((t) => !t.completed)
    .reduce((sum, t) => sum + t.durationMin, 0);

  const todayDoneCount = todayTasks.filter((t) => t.completed).length;

  const stats = [
    { value: `${todayDoneCount}/${todayTasks.length}`, label: "今日完成" },
    { value: formatHours(weekDoneMin), label: "本周完成" },
    { value: formatHours(todayRemainingMin), label: "剩余任务" },
  ];

  return (
    <section className="pb-3">
      <div className="grid grid-cols-3 gap-3">
        {stats.map((s) => (
          <div
            key={s.label}
            className="flex flex-col items-center p-3"
            style={{
              backgroundColor: "var(--color-surface)",
              borderRadius: "var(--radius-md)",
              border: "1px solid var(--color-border)",
            }}
          >
            <span
              className="text-lg font-bold"
              style={{ color: "var(--color-text)" }}
            >
              {s.value}
            </span>
            <span
              className="text-xs mt-0.5 text-center"
              style={{ color: "var(--color-text-muted)" }}
            >
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

import { useTaskStore } from "@/stores/useTaskStore";
import TaskRow from "@/components/common/TaskRow";

export default function TodayExecution() {
  const tasks = useTaskStore((s) => s.tasks);
  const today = useTaskStore((s) => s.today);
  const toggleTask = useTaskStore((s) => s.toggleTask);

  const todayTasks = tasks.filter((t) => t.day === today);

  const totalMin = tasks.reduce((sum, t) => sum + t.durationMin, 0);
  const doneMin = tasks
    .filter((t) => t.completed)
    .reduce((sum, t) => sum + t.durationMin, 0);
  const percent = totalMin === 0 ? 0 : Math.round((doneMin / totalMin) * 100);

  return (
    <section className="pb-3">
      <div
        className="p-4"
        style={{
          backgroundColor: "var(--color-surface)",
          borderRadius: "var(--radius-md)",
          border: "1px solid var(--color-border)",
          boxShadow: "var(--shadow-sm)",
        }}
      >
        <div className="flex items-center justify-between mb-1">
          <h2
            className="text-sm font-semibold"
            style={{ color: "var(--color-text)" }}
          >
            今日执行
          </h2>
          <span
            className="text-xs"
            style={{ color: "var(--color-text-muted)" }}
          >
            {todayTasks.length} 项
          </span>
        </div>

        <div>
          {todayTasks.map((task) => (
            <TaskRow key={task.id} task={task} onToggle={toggleTask} />
          ))}
          {todayTasks.length === 0 && (
            <p
              className="py-6 text-center text-sm"
              style={{ color: "var(--color-text-muted)" }}
            >
              今天还没有任务，去任务页安排一下吧
            </p>
          )}
        </div>

        <div className="mt-3">
          <div className="flex justify-between items-center mb-1.5">
            <span
              className="text-xs"
              style={{ color: "var(--color-text-muted)" }}
            >
              本周进度
            </span>
            <span
              className="text-xs font-medium"
              style={{ color: "var(--color-text)" }}
            >
              {percent}%
            </span>
          </div>
          <div
            className="w-full rounded-full overflow-hidden"
            style={{ height: 8, backgroundColor: "var(--color-surface-muted)" }}
          >
            <div
              className="rounded-full transition-all duration-300"
              style={{
                width: `${percent}%`,
                height: 8,
                backgroundColor: "var(--color-primary)",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

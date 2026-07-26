import { useRef } from "react";
import { Upload, Download } from "lucide-react";
import WeekOverview from "@/components/tasks/WeekOverview";
import DayTaskGroup from "@/components/tasks/DayTaskGroup";
import TaskEditor from "@/components/tasks/TaskEditor";
import ScheduleCard from "@/components/tasks/ScheduleCard";
import CheckinCalendar from "@/components/records/CheckinCalendar";
import StudyStats from "@/components/records/StudyStats";
import { useTaskStore } from "@/stores/useTaskStore";

export default function TasksPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const tasks = useTaskStore((s) => s.tasks);
  const importTasks = useTaskStore((s) => s.importTasks);

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(tasks, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "daily-tasks.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (file: File | null) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result as string);
        if (Array.isArray(data)) {
          importTasks(data);
        }
      } catch {
        alert("文件格式错误，请上传有效的任务 JSON 文件");
      }
    };
    reader.readAsText(file);
  };

  return (
    <>
      <header className="pb-3 flex items-center justify-between">
        <div>
          <h1
            className="text-xl font-semibold"
            style={{ color: "var(--color-text)" }}
          >
            本周任务
          </h1>
          <p className="text-sm mt-0.5" style={{ color: "var(--color-text-muted)" }}>
            可手动增删改，支持导入导出
          </p>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={handleExport}
            className="flex items-center gap-1 px-2.5 py-1.5 text-xs transition-colors"
            style={{
              borderRadius: "var(--radius-sm)",
              border: "1px solid var(--color-border)",
              color: "var(--color-text)",
            }}
            aria-label="导出任务"
          >
            <Download className="w-3.5 h-3.5" />
            导出
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-1 px-2.5 py-1.5 text-xs transition-colors"
            style={{
              borderRadius: "var(--radius-sm)",
              border: "1px solid var(--color-border)",
              color: "var(--color-text)",
            }}
            aria-label="导入任务"
          >
            <Upload className="w-3.5 h-3.5" />
            导入
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              handleImport(e.target.files?.[0] ?? null);
              e.target.value = "";
            }}
          />
        </div>
      </header>
      <WeekOverview />
      <ScheduleCard />
      <DayTaskGroup />
      <CheckinCalendar />
      <StudyStats />
      <TaskEditor />
    </>
  );
}

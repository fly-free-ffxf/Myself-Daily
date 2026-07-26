import { create } from "zustand";
import { persist } from "zustand/middleware";
import { INITIAL_TASKS } from "@/data/mock";
import type { Task, TaskDraft, WeekDay } from "@/types";

/** 根据当前日期动态计算今日是周几 */
export function getToday(): WeekDay {
  const map: WeekDay[] = [
    "周日",
    "周一",
    "周二",
    "周三",
    "周四",
    "周五",
    "周六",
  ];
  return map[new Date().getDay()];
}

interface TaskState {
  tasks: Task[];
  today: WeekDay;
  editorOpen: boolean;
  editingId: string | null;

  toggleTask: (id: string) => void;
  markAsToday: (id: string) => void;
  acceptSuggestionTask: (taskId?: string) => void;
  openEditor: (id?: string) => void;
  closeEditor: () => void;
  addTask: (draft: TaskDraft) => void;
  updateTask: (id: string, draft: TaskDraft) => void;
  deleteTask: (id: string) => void;
  /** 导入任务（覆盖） */
  importTasks: (tasks: Task[]) => void;
  /** 重置为初始示例数据 */
  resetTasks: () => void;
}

function genId(): string {
  return `t${Date.now()}`;
}

export const useTaskStore = create<TaskState>()(
  persist(
    (set) => ({
      tasks: INITIAL_TASKS,
      today: getToday(),
      editorOpen: false,
      editingId: null,

      toggleTask: (id) =>
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === id ? { ...t, completed: !t.completed } : t,
          ),
        })),

      markAsToday: (id) =>
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === id
              ? { ...t, day: state.today, completed: false }
              : t,
          ),
        })),

      acceptSuggestionTask: (taskId) =>
        set((state) => {
          if (!taskId) return state;
          return {
            tasks: state.tasks.map((t) =>
              t.id === taskId
                ? { ...t, day: state.today, completed: false }
                : t,
            ),
          };
        }),

      openEditor: (id) => set({ editorOpen: true, editingId: id ?? null }),
      closeEditor: () => set({ editorOpen: false, editingId: null }),

      addTask: (draft) =>
        set((s) => ({
          tasks: [...s.tasks, { ...draft, id: genId() }],
          editorOpen: false,
          editingId: null,
        })),

      updateTask: (id, draft) =>
        set((s) => ({
          tasks: s.tasks.map((t) => (t.id === id ? { ...t, ...draft } : t)),
          editorOpen: false,
          editingId: null,
        })),

      deleteTask: (id) =>
        set((s) => ({
          tasks: s.tasks.filter((t) => t.id !== id),
          editorOpen: false,
          editingId: null,
        })),

      importTasks: (tasks) => set({ tasks }),
      resetTasks: () => set({ tasks: INITIAL_TASKS }),
    }),
    {
      name: "daily-tasks",
      partialize: (s) => ({ tasks: s.tasks }),
    },
  ),
);

import { useTaskStore } from "@/stores/useTaskStore";
import { useNoteStore } from "@/stores/useNoteStore";
import { useScheduleStore } from "@/stores/useScheduleStore";
import {
  pullNotes,
  pullSchedule,
  pullTasks,
  pushNotes,
  pushSchedule,
  pushTasks,
} from "@/lib/sync";

/** 拉取时设为 true，避免 set 触发 subscribe 又推回去 */
let isPulling = false;

/** 简易防抖 */
function debounce<T extends (...args: never[]) => void>(fn: T, ms: number): T {
  let timer: ReturnType<typeof setTimeout> | null = null;
  return ((...args: never[]) => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  }) as T;
}

/* ============ 推送（防抖 800ms） ============ */

const pushTasksDebounced = debounce((tasks: ReturnType<typeof useTaskStore.getState>["tasks"]) => {
  if (isPulling) return;
  void pushTasks(tasks);
}, 800);

const pushNotesDebounced = debounce((notes: ReturnType<typeof useNoteStore.getState>["notes"]) => {
  if (isPulling) return;
  void pushNotes(notes);
}, 800);

const pushScheduleDebounced = debounce((image: string | null) => {
  if (isPulling) return;
  void pushSchedule(image);
}, 800);

/** 订阅本地状态变化，自动推送到云端 */
function setupSubscriptions() {
  useTaskStore.subscribe((state, prev) => {
    if (state.tasks !== prev.tasks) pushTasksDebounced(state.tasks);
  });
  useNoteStore.subscribe((state, prev) => {
    if (state.notes !== prev.notes) pushNotesDebounced(state.notes);
  });
  useScheduleStore.subscribe((state, prev) => {
    if (state.image !== prev.image) pushScheduleDebounced(state.image);
  });
}

/* ============ 拉取合并 ============ */

async function syncTasksOnce() {
  const remote = await pullTasks();
  const local = useTaskStore.getState().tasks;
  isPulling = true;
  if (remote.length > 0) {
    useTaskStore.setState({ tasks: remote });
  } else if (local.length > 0) {
    // 远端空、本地有数据 → 推送本地
    void pushTasks(local);
  }
  isPulling = false;
}

async function syncNotesOnce() {
  const remote = await pullNotes();
  const local = useNoteStore.getState().notes;
  isPulling = true;
  if (remote.length > 0) {
    useNoteStore.setState({ notes: remote });
  } else if (local.length > 0) {
    void pushNotes(local);
  }
  isPulling = false;
}

async function syncScheduleOnce() {
  const remote = await pullSchedule();
  const local = useScheduleStore.getState().image;
  isPulling = true;
  if (remote !== null) {
    useScheduleStore.setState({ image: remote });
  } else if (local !== null) {
    void pushSchedule(local);
  }
  isPulling = false;
}

/* ============ 对外入口 ============ */

let initialized = false;

/** 应用启动时调用一次：拉取云端数据并合并，订阅本地变化自动推送 */
export async function initSync() {
  if (initialized) return;
  initialized = true;
  setupSubscriptions();
  await Promise.all([
    syncTasksOnce(),
    syncNotesOnce(),
    syncScheduleOnce(),
  ]);
  console.log("[sync] 初始化完成");
}

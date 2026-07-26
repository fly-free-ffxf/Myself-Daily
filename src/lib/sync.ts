import { supabase } from "./supabase";
import type { Note, Task } from "@/types";

/* ============ 类型转换 ============ */

interface TaskRow {
  id: string;
  title: string;
  duration_min: number;
  completed: boolean;
  day: string;
  category: string;
  start_time: string | null;
  updated_at: string;
}

interface NoteRow {
  id: string;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
}

interface ScheduleRow {
  id: string;
  image: string | null;
  updated_at: string;
}

function rowToTask(r: TaskRow): Task {
  return {
    id: r.id,
    title: r.title,
    durationMin: r.duration_min,
    completed: r.completed,
    day: r.day as Task["day"],
    category: r.category as Task["category"],
    startTime: r.start_time ?? undefined,
  };
}

function taskToRow(t: Task): TaskRow {
  return {
    id: t.id,
    title: t.title,
    duration_min: t.durationMin,
    completed: t.completed,
    day: t.day,
    category: t.category,
    start_time: t.startTime ?? null,
    updated_at: new Date().toISOString(),
  };
}

function rowToNote(r: NoteRow): Note {
  return {
    id: r.id,
    title: r.title,
    content: r.content,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  };
}

function noteToRow(n: Note): NoteRow {
  return {
    id: n.id,
    title: n.title,
    content: n.content,
    created_at: n.createdAt,
    updated_at: n.updatedAt,
  };
}

/* ============ Tasks ============ */

export async function pullTasks(): Promise<Task[]> {
  const { data, error } = await supabase
    .from("tasks")
    .select("*")
    .order("updated_at", { ascending: false });
  if (error) {
    console.error("[sync] pullTasks 失败:", error.message);
    return [];
  }
  return (data as TaskRow[]).map(rowToTask);
}

export async function pushTasks(tasks: Task[]): Promise<void> {
  // 先删全部，再插入（单用户场景足够可靠）
  const { error: delErr } = await supabase
    .from("tasks")
    .delete()
    .neq("id", "__none__");
  if (delErr) {
    console.error("[sync] pushTasks 删除失败:", delErr.message);
    return;
  }
  if (tasks.length === 0) return;
  const rows = tasks.map(taskToRow);
  const { error: insErr } = await supabase.from("tasks").insert(rows);
  if (insErr) console.error("[sync] pushTasks 插入失败:", insErr.message);
}

/* ============ Notes ============ */

export async function pullNotes(): Promise<Note[]> {
  const { data, error } = await supabase
    .from("notes")
    .select("*")
    .order("updated_at", { ascending: false });
  if (error) {
    console.error("[sync] pullNotes 失败:", error.message);
    return [];
  }
  return (data as NoteRow[]).map(rowToNote);
}

export async function pushNotes(notes: Note[]): Promise<void> {
  const { error: delErr } = await supabase
    .from("notes")
    .delete()
    .neq("id", "__none__");
  if (delErr) {
    console.error("[sync] pushNotes 删除失败:", delErr.message);
    return;
  }
  if (notes.length === 0) return;
  const rows = notes.map(noteToRow);
  const { error: insErr } = await supabase.from("notes").insert(rows);
  if (insErr) console.error("[sync] pushNotes 插入失败:", insErr.message);
}

/* ============ Schedule ============ */

export async function pullSchedule(): Promise<string | null> {
  const { data, error } = await supabase
    .from("schedule")
    .select("*")
    .eq("id", "main")
    .maybeSingle();
  if (error) {
    console.error("[sync] pullSchedule 失败:", error.message);
    return null;
  }
  return (data as ScheduleRow | null)?.image ?? null;
}

export async function pushSchedule(image: string | null): Promise<void> {
  const { error } = await supabase.from("schedule").upsert({
    id: "main",
    image,
    updated_at: new Date().toISOString(),
  });
  if (error) console.error("[sync] pushSchedule 失败:", error.message);
}

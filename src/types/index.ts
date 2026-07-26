export type TaskCategory = "申论" | "行测" | "数据" | "其他";

export type WeekDay = "周一" | "周二" | "周三" | "周四" | "周五" | "周六" | "周日";

export interface Task {
  id: string;
  title: string;
  durationMin: number;
  completed: boolean;
  day: WeekDay;
  category: TaskCategory;
  /** 可选开始时间，HH:mm 格式，用于时间线排序 */
  startTime?: string;
}

export type TaskDraft = Omit<Task, "id">;

export interface Suggestion {
  id: string;
  text: string;
  /** 采纳时若提供，则切换该任务为今日待办 */
  taskId?: string;
  category: TaskCategory;
}

export interface TimelineBlock {
  start: string;
  end: string;
  label: string;
  /** 色块使用的 CSS 变量名 */
  colorVar: string;
}

export interface DayCheckin {
  date: string;
  minutes: number;
}

export interface User {
  name: string;
  goal: string;
  avatarInitial: string;
}

export interface NavItem {
  key: string;
  label: string;
  to: string;
  icon: "home" | "tasks" | "records" | "profile";
}

/* ===== 日记相关 ===== */

export type Mood = "happy" | "calm" | "tired" | "sad" | "excited" | "neutral";

export type Weather = "sunny" | "cloudy" | "rainy" | "snowy" | "foggy";

export interface DiaryEntry {
  id: string;
  title: string;
  content: string;
  /** 多标签，便于日后做自媒体时分类检索 */
  tags: string[];
  mood: Mood;
  weather: Weather;
  location?: string;
  /** 图片 base64 字符串数组，自媒体素材 */
  images: string[];
  category?: TaskCategory;
  /** 精选/置顶标记 */
  featured: boolean;
  /** ISO 时间戳 */
  createdAt: string;
}

export type DiaryDraft = Omit<DiaryEntry, "id" | "createdAt">;

/* ===== 笔记相关 ===== */

export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export type NoteDraft = Pick<Note, "title" | "content">;

export type RecordsTab = "study" | "diary" | "note";

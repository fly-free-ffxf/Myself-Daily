import type {
  Task,
  Suggestion,
  TimelineBlock,
  DayCheckin,
  User,
  WeekDay,
} from "@/types";

export const USER: User = {
  name: "同学菲菲",
  goal: "2026 国考备考",
  avatarInitial: "菲",
};

/** 本周今日为周日，任务按日分组 */
export const WEEK_DAYS: WeekDay[] = [
  "周一",
  "周二",
  "周三",
  "周四",
  "周五",
  "周六",
  "周日",
];

export const TODAY: WeekDay = "周日";

export const INITIAL_TASKS: Task[] = [
  // 周日（今日）
  { id: "t1", title: "晨读申论范文 30min", durationMin: 30, completed: true, day: "周日", category: "申论" },
  { id: "t2", title: "行测错题 1h", durationMin: 60, completed: false, day: "周日", category: "行测" },
  { id: "t3", title: "数据分析第3讲", durationMin: 45, completed: false, day: "周日", category: "数据" },
  // 周一
  { id: "t4", title: "申论小题练习", durationMin: 40, completed: true, day: "周一", category: "申论" },
  { id: "t5", title: "行测言语理解", durationMin: 50, completed: true, day: "周一", category: "行测" },
  // 周二
  { id: "t6", title: "申论大作文", durationMin: 60, completed: true, day: "周二", category: "申论" },
  { id: "t7", title: "行测数量关系", durationMin: 45, completed: false, day: "周二", category: "行测" },
  // 周三
  { id: "t8", title: "数据第2讲复习", durationMin: 30, completed: true, day: "周三", category: "数据" },
  { id: "t9", title: "行测判断推理", durationMin: 55, completed: true, day: "周三", category: "行测" },
  // 周四
  { id: "t10", title: "申论素材积累", durationMin: 30, completed: true, day: "周四", category: "申论" },
  // 周五
  { id: "t11", title: "行测真题一套", durationMin: 90, completed: true, day: "周五", category: "行测" },
  // 周六
  { id: "t12", title: "申论真题一套", durationMin: 90, completed: true, day: "周六", category: "申论" },
  { id: "t13", title: "错题回顾", durationMin: 30, completed: true, day: "周六", category: "其他" },
];

export const SUGGESTIONS: Suggestion[] = [
  { id: "s1", text: "今天状态不错，试试行测错题 1h？", taskId: "t2", category: "行测" },
  { id: "s2", text: "上午脑子清醒，背一段申论金句如何？", category: "申论" },
  { id: "s3", text: "数据分析第3讲还差一点，趁现在收尾？", taskId: "t3", category: "数据" },
  { id: "s4", text: "换个节奏，做一组判断推理 20min？", category: "行测" },
  { id: "s5", text: "整理本周错题，为明日复盘做准备？", category: "其他" },
];

export const TIMELINE: TimelineBlock[] = [
  { start: "07-08", end: "08-12", label: "睡眠", colorVar: "var(--brand-200)" },
  { start: "08-12", end: "08-12", label: "上课", colorVar: "var(--brand-400)" },
  { start: "14-17", end: "14-17", label: "学习", colorVar: "var(--brand-700)" },
  { start: "17-18", end: "17-18", label: "运动", colorVar: "var(--brand-300)" },
  { start: "20-22", end: "20-22", label: "自由", colorVar: "var(--brand-500)" },
];

/** 当月打卡记录（分钟），用于热力图 */
export const MONTH_CHECKINS: DayCheckin[] = (() => {
  const days: DayCheckin[] = [];
  // 简化：填充近 30 天的模拟数据
  const base = new Date(2026, 6, 20).getTime();
  for (let i = 29; i >= 0; i--) {
    const d = new Date(base - i * 86400000);
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const weekday = d.getDay();
    // 周末学习时长偏长
    const baseMin = weekday === 0 || weekday === 6 ? 180 : 90;
    const jitter = ((i * 37) % 60) - 20;
    const minutes = Math.max(0, baseMin + jitter);
    days.push({ date: iso, minutes });
  }
  return days;
})();

/** 本周各科目已学时长（分钟） */
export const WEEK_CATEGORY_MINUTES: Record<string, number> = {
  申论: 210,
  行测: 180,
  数据: 45,
  其他: 30,
};

/** 连续打卡天数 */
export const STREAK_DAYS = 5;

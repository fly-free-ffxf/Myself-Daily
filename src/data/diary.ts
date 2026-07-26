import type { DiaryEntry, Mood, Weather } from "@/types";

/** 心情选项 */
export const MOOD_OPTIONS: { value: Mood; emoji: string; label: string }[] = [
  { value: "happy", emoji: "😊", label: "开心" },
  { value: "excited", emoji: "🔥", label: "兴奋" },
  { value: "calm", emoji: "😌", label: "平静" },
  { value: "neutral", emoji: "😐", label: "一般" },
  { value: "tired", emoji: "😴", label: "疲惫" },
  { value: "sad", emoji: "😢", label: "低落" },
];

/** 天气选项 */
export const WEATHER_OPTIONS: { value: Weather; emoji: string; label: string }[] = [
  { value: "sunny", emoji: "☀️", label: "晴" },
  { value: "cloudy", emoji: "⛅", label: "多云" },
  { value: "rainy", emoji: "🌧️", label: "雨" },
  { value: "snowy", emoji: "❄️", label: "雪" },
  { value: "foggy", emoji: "🌫️", label: "雾" },
];

/** 预设标签：覆盖备考日常与自媒体素材分类 */
export const PRESET_TAGS: string[] = [
  "备考日常",
  "行测错题",
  "申论素材",
  "灵感碎片",
  "复盘",
  "生活记录",
  "金句摘抄",
  "待整理",
];

/** 初始 Mock 日记 */
export const INITIAL_DIARY_ENTRIES: DiaryEntry[] = [
  {
    id: "d1",
    title: "今天终于把行测错题啃下来了",
    content:
      "下午连做两小时判断推理，错题从 12 题降到 4 题，归纳出三个常错点：图形旋转方向、定义主语偷换、削弱论据优先级。晚自习再刷一组验证一下。",
    tags: ["行测错题", "复盘"],
    mood: "excited",
    weather: "sunny",
    location: "图书馆三楼",
    images: [],
    category: "行测",
    featured: true,
    createdAt: "2026-07-25T20:30:00.000Z",
  },
  {
    id: "d2",
    title: "人民日报金句三条",
    content:
      "1. 江山就是人民，人民就是江山。\n2. 时代是出卷人，我们是答卷人，人民是阅卷人。\n3. 心中有信仰，脚下有力量。\n这种排比+人民立场的句式，申论大作文开篇可以直接套。",
    tags: ["申论素材", "金句摘抄"],
    mood: "calm",
    weather: "cloudy",
    location: "宿舍",
    images: [],
    category: "申论",
    featured: true,
    createdAt: "2026-07-24T22:10:00.000Z",
  },
  {
    id: "d3",
    title: "状态不好的一天",
    content:
      "上午起晚了，整个上午昏昏沉沉。下午硬撑着做了一套资料分析，正确率掉到 60%。允许自己休息，明天重新出发。",
    tags: ["备考日常", "生活记录"],
    mood: "tired",
    weather: "rainy",
    location: "宿舍",
    images: [],
    category: "其他",
    featured: false,
    createdAt: "2026-07-23T21:00:00.000Z",
  },
  {
    id: "d4",
    title: "一个关于效率的灵感",
    content:
      "想到一个自媒体选题：备考人如何用『番茄钟+错题本』把碎片时间变废为宝。可以拍一期 vlog，记录一天的时间切片。先记下来，等周末整理脚本。",
    tags: ["灵感碎片", "待整理"],
    mood: "excited",
    weather: "sunny",
    location: "食堂",
    images: [],
    category: "其他",
    featured: false,
    createdAt: "2026-07-22T12:40:00.000Z",
  },
  {
    id: "d5",
    title: "本周复盘：进度 57%，下周怎么提",
    content:
      "本周完成 8h，原计划 14h，缺口主要在数据分析和申论大作文。下周固定早晨 30min 申论范文 + 晚 1h 数据分析，周末留 2h 整体复盘。",
    tags: ["复盘"],
    mood: "neutral",
    weather: "cloudy",
    location: "图书馆三楼",
    images: [],
    category: "其他",
    featured: false,
    createdAt: "2026-07-21T19:20:00.000Z",
  },
];

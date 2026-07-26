# 技术架构文档 - 学习规划工作台

## 1. 架构设计

```mermaid
flowchart LR
    "A[前端 React + Vite]" --> "B[路由 React Router]"
    "B --> C[工作台首页]"
    "B --> D[任务页]"
    "B --> E[记录页]"
    "B --> F[我的页]"
    "C --> G[本地状态管理 useState]"
    "D --> G"
    "E --> G"
    "F --> H[主题 Context + localStorage]"
    "G --> I[Mock 数据层 data/tasks.ts]"
```

纯前端单页应用，无后端。所有数据通过 Mock 数据层提供，状态在前端内存中维护，主题偏好持久化到 localStorage。

## 2. 技术说明

- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite 5
- **样式方案**：Tailwind CSS v4（与设计稿一致，使用 CSS 变量主题）
- **路由**：React Router v6
- **图标**：内联 SVG（lucide 风格，1.5px 描边）
- **字体**：Geist（通过 @fontsource/geist 引入，避免 CDN 依赖）
- **初始化工具**：`npm create vite@latest` + React + TS 模板

## 3. 路由定义

| 路由 | 用途 |
|-------|---------|
| `/` | 工作台首页（默认重定向到 `/home`） |
| `/home` | 工作台首页：问候、建议、今日执行、统计、时间线 |
| `/tasks` | 任务页：本周任务总览、按日拆解 |
| `/records` | 记录页：打卡日历、学习统计 |
| `/profile` | 我的页：个人信息、主题切换、设置入口 |

## 4. 目录结构

```
src/
├── main.tsx                 # 应用入口
├── App.tsx                  # 根组件 + 路由
├── index.css                # Tailwind + CSS 变量主题（亮/暗）
├── theme/
│   └── ThemeProvider.tsx    # 主题 Context，读写 localStorage
├── data/
│   └── mock.ts              # Mock 数据：任务、建议、打卡、统计
├── components/
│   ├── layout/
│   │   ├── AppShell.tsx     # 响应式外壳：移动端底部导航 / 桌面端侧边导航
│   │   ├── BottomNav.tsx    # 移动端底部导航
│   │   └── SideNav.tsx      # 桌面端侧边导航
│   ├── home/
│   │   ├── Greeting.tsx
│   │   ├── SuggestionCard.tsx
│   │   ├── TodayExecution.tsx
│   │   ├── QuickStats.tsx
│   │   └── Timeline.tsx
│   ├── tasks/
│   │   ├── WeekOverview.tsx
│   │   └── DayTaskGroup.tsx
│   ├── records/
│   │   ├── RecordsTabs.tsx  # 学习记录 / 日记 Tab 切换
│   │   ├── CheckinCalendar.tsx
│   │   ├── StudyStats.tsx
│   │   ├── DiaryList.tsx    # 日记列表 + 标签筛选
│   │   ├── DiaryCard.tsx    # 单条日记卡片
│   │   └── DiaryEditor.tsx  # 日记编辑器（模态）
│   └── profile/
│       ├── ProfileHeader.tsx
│       └── SettingsList.tsx
├── pages/
│   ├── HomePage.tsx
│   ├── TasksPage.tsx
│   ├── RecordsPage.tsx
│   └── ProfilePage.tsx
└── types/
    └── index.ts             # Task / Suggestion / Checkin 等类型定义
```

## 5. 交互与状态

- **任务勾选**：`tasks` 状态数组，`toggleTask(id)` 切换 `completed` 字段，今日执行卡与任务页共享状态（提升到 AppShell）
- **进度条联动**：根据已完成任务时长 / 本周总时长计算百分比，自动重算
- **建议切换**：`suggestions` 数组 + `currentIdx`，「换一个」递增取模，「好呀」将建议写入今日任务
- **主题切换**：`ThemeProvider` 暴露 `theme` 与 `toggleTheme`，在 `<html>` 上切换 `class="dark"`
- **导航切换**：React Router `NavLink`，激活态通过 `data-active` 属性样式化
- **日记管理**：`useDiaryStore` 维护 `entries` 数组与 `activeTag` 筛选状态，`addDiary/updateDiary/deleteDiary/toggleFeatured`，图片以 base64 内存存储（无后端）
- **Tab 切换**：`useDiaryStore` 内 `tab: 'study' | 'diary'`，记录页头部 Tab 切换

## 6. 数据模型（Mock）

```typescript
// types/index.ts
export interface Task {
  id: string;
  title: string;
  durationMin: number;        // 预计时长（分钟）
  completed: boolean;
  day: 'today' | string;      // 今天或周几
  category: '申论' | '行测' | '数据' | '其他';
}

export interface Suggestion {
  id: string;
  text: string;
  taskId?: string;            // 采纳时关联的任务
}

export interface TimelineBlock {
  start: string;              // 'HH-MM'
  end: string;
  label: string;              // 睡眠/上课/学习/运动/自由
  colorVar: string;           // CSS 变量名
}

export interface DayCheckin {
  date: string;               // YYYY-MM-DD
  minutes: number;            // 当日学习时长
}

export type Mood = 'happy' | 'calm' | 'tired' | 'sad' | 'excited' | 'neutral';
export type Weather = 'sunny' | 'cloudy' | 'rainy' | 'snowy' | 'foggy';

export interface DiaryEntry {
  id: string;
  title: string;
  content: string;
  tags: string[];             // 多标签，便于自媒体分类检索
  mood: Mood;
  weather: Weather;
  location?: string;
  images: string[];           // base64 内存存储，自媒体素材
  category?: TaskCategory;    // 关联考试科目
  featured: boolean;          // 精选/置顶
  createdAt: string;          // ISO 时间戳
}
```

## 7. 响应式策略

- **断点**：`md (768px)`、`lg (1024px)`
- **移动端**：`AppShell` 渲染 `BottomNav`，内容区 `pb-24` 避让导航
- **桌面端**：`lg:` 以上渲染 `SideNav`（固定宽度 240px），内容区居中 `max-w-2xl`，隐藏 `BottomNav`
- **触摸优化**：按钮最小 44px 触摸区，`-webkit-tap-highlight-color: transparent`

## 8. 运行方式

```bash
npm install      # 安装依赖
npm run dev      # 启动开发服务器（默认 5173 端口）
npm run build    # 生产构建
npm run preview  # 预览生产构建
```

import { useDiaryStore } from "@/stores/useDiaryStore";
import RecordsTabs from "@/components/records/RecordsTabs";
import DiaryList from "@/components/records/DiaryList";
import DiaryEditor from "@/components/records/DiaryEditor";
import NoteList from "@/components/records/NoteList";
import NoteEditor from "@/components/records/NoteEditor";

export default function RecordsPage() {
  const tab = useDiaryStore((s) => s.tab);

  return (
    <>
      <header className="pb-3">
        <h1
          className="text-xl font-semibold"
          style={{ color: "var(--color-text)" }}
        >
          {tab === "diary" ? "我的日记" : "笔记"}
        </h1>
        <p className="text-sm mt-0.5" style={{ color: "var(--color-text-muted)" }}>
          {tab === "diary"
            ? "记录灵感与日常，沉淀为自媒体素材"
            : "快速记录，自动保存到本地"}
        </p>
      </header>

      <RecordsTabs />

      {tab === "diary" ? <DiaryList /> : <NoteList />}

      {/* 编辑器（全局挂载，仅在 open 时渲染） */}
      <DiaryEditor />
      <NoteEditor />
    </>
  );
}

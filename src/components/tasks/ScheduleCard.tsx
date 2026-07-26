import { useRef } from "react";
import { ImagePlus, Trash2, Calendar } from "lucide-react";
import { useScheduleStore } from "@/stores/useScheduleStore";

function readFileAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function ScheduleCard() {
  const image = useScheduleStore((s) => s.image);
  const setImage = useScheduleStore((s) => s.setImage);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = async (file: File | null) => {
    if (!file) return;
    const url = await readFileAsDataURL(file);
    setImage(url);
  };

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
        <div className="flex items-center justify-between mb-3">
          <h2
            className="flex items-center gap-1.5 text-sm font-semibold"
            style={{ color: "var(--color-text)" }}
          >
            <Calendar className="w-4 h-4" />
            我的课表
          </h2>
          {image && (
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="text-xs px-2 py-1 transition-colors"
                style={{
                  borderRadius: "var(--radius-sm)",
                  border: "1px solid var(--color-border)",
                  color: "var(--color-text)",
                }}
              >
                更换
              </button>
              <button
                type="button"
                onClick={() => setImage(null)}
                className="flex items-center gap-1 text-xs px-2 py-1 transition-colors"
                style={{
                  borderRadius: "var(--radius-sm)",
                  border: "1px solid var(--color-border)",
                  color: "var(--danger-700)",
                }}
              >
                <Trash2 className="w-3 h-3" />
                删除
              </button>
            </div>
          )}
        </div>

        {image ? (
          <img
            src={image}
            alt="课表"
            className="w-full rounded"
            style={{ border: "1px solid var(--color-border)" }}
          />
        ) : (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full flex flex-col items-center justify-center gap-2 py-8"
            style={{
              backgroundColor: "var(--color-surface-muted)",
              borderRadius: "var(--radius-sm)",
              border: "1px dashed var(--color-border-strong)",
              color: "var(--color-text-muted)",
            }}
          >
            <ImagePlus className="w-6 h-6" />
            <span className="text-xs">上传课表图片</span>
          </button>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            handleUpload(e.target.files?.[0] ?? null);
            e.target.value = "";
          }}
        />
      </div>
    </section>
  );
}

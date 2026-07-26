import { create } from "zustand";
import { persist } from "zustand/middleware";

interface ScheduleState {
  /** 课表图片 base64 */
  image: string | null;
  setImage: (image: string | null) => void;
}

export const useScheduleStore = create<ScheduleState>()(
  persist(
    (set) => ({
      image: null,
      setImage: (image) => set({ image }),
    }),
    {
      name: "daily-schedule",
    },
  ),
);

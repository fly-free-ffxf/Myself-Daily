import Greeting from "@/components/home/Greeting";
import SuggestionCard from "@/components/home/SuggestionCard";
import TodayExecution from "@/components/home/TodayExecution";
import QuickStats from "@/components/home/QuickStats";
import Timeline from "@/components/home/Timeline";

export default function HomePage() {
  return (
    <>
      <Greeting />
      <SuggestionCard />
      <TodayExecution />
      <QuickStats />
      <Timeline />
    </>
  );
}

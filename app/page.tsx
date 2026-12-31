import Header from "@/components/Header";
import Landing from "@/components/Landing";
import TheEngineer from "@/components/TheEngineer";
import Experience from "@/components/Experience";
import Ending from "@/components/Ending";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--color-void)]">
      <Header />
      <Landing />
      <TheEngineer />
      <Experience />
      <Ending />
    </div>
  );
}

import Hero from "@/components/Hero";
import SkillSets from "@/components/SkillSets";
import HeavyProjects from "@/components/HeavyProjects";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-secondary selection:text-white">
      <Hero />
      <SkillSets />
      <HeavyProjects />
    </main>
  );
}

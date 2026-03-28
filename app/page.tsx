import { AssistantChat } from "@/components/assistant-chat";
import { HeroCard } from "@/components/hero-card";

export default function HomePage() {
  return (
    <main className="page">
      <section className="hero">
        <HeroCard />
        <AssistantChat />
      </section>
    </main>
  );
}

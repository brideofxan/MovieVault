import Header from "../components/Header/Header";
import MediaCard from "../components/MediaCard/MediaCard";
import { useMedia } from "../hooks/useMedia";

export default function Home() {
  const { cards } = useMedia();

  return (
    <main className="bg-zinc-900">
      <Header />
      <section className="grid gap-10 p-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.slice(0, 8).map((card) => (
          <MediaCard key={card.id} media={card} />
        ))}
      </section>
    </main>
  );
}

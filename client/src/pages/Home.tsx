import MediaCard from "../components/MediaCard";
import { useMedia } from "../hooks/useMedia";
import Header from "../components/Header/Header";

export default function Home() {
  const { cards } = useMedia();

  return (
    <>
      <Header />
      <section className="grid gap-10 p-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.slice(0, 8).map((card) => (
          <MediaCard key={card.id} media={card} />
        ))}
      </section>
    </>
  );
}

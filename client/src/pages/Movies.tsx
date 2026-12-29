// TODO: Bestäm bagrundsfärg på genreknappar.

import Header from "../components/Header/Header";
import MediaCard from "../components/MediaCard/MediaCard";
import Button from "../components/ui/Button";
import { useMedia } from "../hooks/useMedia";

export default function Movies() {
  const { cards } = useMedia({ type: "movie" });

  return (
    <main className="bg-zinc-900">
      <Header />
      <section className="grid gap-10 p-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <MediaCard key={card.id} media={card} />
        ))}
      </section>
    </main>
  );
}

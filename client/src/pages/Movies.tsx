// Props:
// [x] children
// [x] button type
// [x] onClick
// [x] variants
// [x] size
// [x] className, default to ""
// [ ] button state
// [ ] aria-pressed

// TODO: Bestäm bagrundsfärg på genreknappar.

// Logga ut: w-full sm:w-auto

// Logga in, registrera, återställ lösenord: mt-2 w-full sm:mx-auto sm:w-auto

// Tillbaka: inline-block

import Header from "../components/Header/Header";
import MediaCard from "../components/MediaCard/MediaCard";
import { useMedia } from "../hooks/useMedia";

function Button({ children, type, onClick, variant, size, className = "" }) {
  const variants = {
    genre:
      "rounded-xl bg-blue-800 font-bold text-zinc-100 hover:bg-blue-700 active:translate-y-px active:bg-blue-700/80 aria-pressed:bg-blue-600",
    primary:
      "rounded-full bg-white font-semibold text-black hover:bg-neutral-200",
    logout:
      "rounded-full border border-red-700/60 bg-red-900 font-semibold text-white hover:bg-red-800",
  };

  const sizes = {
    base: "p-2",
    sm: "px-5 py-2 text-xs",
    md: "px-14 py-3",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`cursor-pointer transition ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </button>
  );
}

export default function Movies() {
  const { cards } = useMedia({ type: "movie" });

  return (
    <main className="bg-zinc-900">
      <Header />
      <Button
        type="button"
        onClick={() => console.log("testing")}
        variant="genre"
        size="base"
        className="mx-4 mt-10 mb-20"
      >
        Komedi
      </Button>

      <section className="grid gap-10 p-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <MediaCard key={card.id} media={card} />
        ))}
      </section>
    </main>
  );
}

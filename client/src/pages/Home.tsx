import { Link } from "react-router";
import star from "../assets/star.svg";
import filledStar from "../assets/star-filled.svg";
import { useEffect, useState } from "react";

interface MediaItem {
  id: number;
  title: string;
  imgUrl: string;
  publishedDate: string;
  mediaType: string;
  duration: number | null;
  seasons: number | null;
  genres: string;
  genreIds: string;
}

export default function Home() {
  const [mediaCard, setMediaCard] = useState([] as MediaItem[]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/media")
      .then((res) => {
        if (!res.ok) throw new Error("Server fel");
        return res.json();
      })
      .then((data) => setMediaCard(data))
      .catch(() =>
        setError("Kunde inte hämta informationen, vänligen försök igen"),
      );
  }, []);

  function minutesToHoursAndMinutes(min: number) {
    const hours = Math.floor(min / 60);
    const minutes = min % 60;
    return { hours, minutes };
  }

  function formatGenres(genres: string) {
    const [first, second] = genres.split(",");

    return second ? `${first}, ${second.toLowerCase()}` : first;
  }

  return (
    <>
      {mediaCard.map((media) => (
        <article key={media.id} className="relative w-sm">
          <div className="relative">
            <img
              src={media.imgUrl}
              alt=""
              className="aspect-2/3 w-full rounded-md"
            />
            <button type="button" className="absolute right-2 bottom-2 z-1">
              <img src={star} alt="" className="size-8" />
            </button>
          </div>

          <Link
            to="#"
            className="mt-3 mb-5 grid grid-cols-2 gap-3 text-lg font-semibold after:absolute after:inset-0 sm:text-base"
          >
            <h3 className="justify-self-start rounded-md border-2 border-neutral-700 p-2">
              {media.title}
            </h3>
            <p className="self-start justify-self-end rounded-md border-2 border-neutral-700 p-2">
              {media.mediaType === "movie" && media.duration !== null
                ? `${minutesToHoursAndMinutes(media.duration).hours}t
                   ${minutesToHoursAndMinutes(media.duration).minutes}m`
                : `${media.seasons} säsonger`}
            </p>
            <p className="col-span-2 hidden justify-self-start rounded-md border-2 border-neutral-700 p-2 sm:block">
              {media.publishedDate.slice(0, 4)} • {formatGenres(media.genres)}
            </p>
          </Link>
        </article>
      ))}
    </>
  );
}

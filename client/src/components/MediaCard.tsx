import { Link } from "react-router";
import star from "../assets/star.svg";
import filledStar from "../assets/star-filled.svg";
import { formatGenres } from "../util/formatGenres";

export default function MediaCard({ media }) {
  function minutesToHoursAndMinutes(min: number) {
    const hours = Math.floor(min / 60);
    const minutes = min % 60;
    return { hours, minutes };
  }

  return (
    <article className="relative w-sm">
      <Link to="#" aria-label={media.title} className="absolute inset-0 z-1" />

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

      <div className="mt-3 mb-5 grid grid-cols-2 gap-3 text-lg font-semibold sm:text-base">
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
      </div>
    </article>
  );
}

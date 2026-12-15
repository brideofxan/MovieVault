import { Link } from "react-router";
import star from "../assets/star.svg";
import filledStar from "../assets/star-filled.svg";

export default function Home() {
  return (
    <>
      <article>
        <div className="relative">
          <Link to="#">
            <img
              src="https://www.themoviedb.org/t/p/w600_and_h900_face/1fhAJzhzlaHYAPqiKZN5ap7d5PE.jpg"
              alt=""
              className="w-full"
            />
          </Link>
          <button type="button" className="absolute right-2 bottom-2">
            <img src={star} alt="" />
          </button>
        </div>

        <Link to="#">
          <h3>A Million Ways to Die in the West</h3>
          <p>1t 56m</p>
          <p>2014 • Komedi</p>
        </Link>
      </article>
    </>
  );
}

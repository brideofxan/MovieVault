import { useState } from "react";
import headerImage from "../../assets/headerImage.png";
import SearchBar from "./SearchBar";
import FavoriteButton from "./FavoriteButton";
import LoginButton from "./LoginButton";
import NavMenu from "./NavMenu";
import MenuButton from "./MenuButton";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header
      className="flex flex-col gap-6 bg-cover bg-center bg-no-repeat px-10 pt-10 pb-3 text-amber-300 shadow-lg shadow-amber-500"
      style={{ backgroundImage: `url(${headerImage})` }}
    >
      <h1 className="self-center rounded-2xl bg-black/30 px-5 py-2 text-5xl font-bold backdrop-blur-sm lg:self-start">
        MovieVault
      </h1>

      <SearchBar />

      <div className="relative flex flex-wrap items-center justify-end sm:justify-center">
        <div className="flex items-center gap-2 sm:absolute sm:right-0">
          <MenuButton isOpen={isOpen} setIsOpen={setIsOpen} />
          <FavoriteButton />
          <LoginButton />
        </div>

        <NavMenu isOpen={isOpen} />
      </div>
    </header>
  );
}

export default Header;


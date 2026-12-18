import { useState } from 'react'
import headerImage from '../../assets/headerImage.png'
import SearchBar from './SearchBar'
import FavoriteButton from './FavoriteButton'
import LoginButton from './LoginButton'
import NavMenu from './NavMenu'
import MenuButton from './MenuButton'

function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header
      className="bg-cover bg-center bg-no-repeat text-amber-300 px-10 pt-10 pb-3 shadow-amber-500 shadow-lg flex flex-col gap-6"
      style={{ backgroundImage: `url(${headerImage})` }}
    >
      <h1 className="self-center lg:self-start rounded-2xl bg-black/30 backdrop-blur-sm px-5 py-2 text-5xl font-bold">
        MovieVault
      </h1>

      <SearchBar />

      <div className="relative flex flex-wrap items-center justify-end md:justify-center">
        <div className="flex items-center gap-2 md:absolute md:right-0">
          <MenuButton isOpen={isOpen} setIsOpen={setIsOpen} />
          <FavoriteButton />
          <LoginButton />
        </div>

        <NavMenu isOpen={isOpen} />
      </div>
    </header>
  )
}

export default Header
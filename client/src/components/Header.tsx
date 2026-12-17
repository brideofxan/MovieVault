import { useState } from 'react'
import headerImage from '../assets/headerImage.png'
import SearchBar from './SearchBar'
import HeaderButtons from './HeaderButtons'

const links = [
  { href: '/', label: 'Alla' },
  { href: '/films', label: 'Filmer' },
  { href: '/series', label: 'Serier' },
  { href: '/kids', label: 'Barn' },
  { href: '/news', label: 'Nytt' },
  { href: '/coming-soon', label: 'Kommer Snart' },
]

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
        <HeaderButtons isOpen={isOpen} setIsOpen={setIsOpen} />

        <nav
          id="huvudmeny"
          className={`${isOpen ? 'block' : 'hidden'} w-full md:block md:w-auto text-white`}
        >
          <ul className="flex flex-col gap-2 mt-3 rounded-lg bg-gray-900 p-4 md:flex-row md:gap-2 md:mt-0 md:bg-transparent md:p-0">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block px-3 py-1 rounded-lg hover:bg-gray-800 active:bg-gray-800"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
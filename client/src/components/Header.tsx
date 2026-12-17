import { useState } from 'react'
import star from '../assets/star.svg'
import logIn from '../assets/logIn.svg'
import headerImage from '../assets/headerImage.png'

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

      <div className="relative self-center w-full max-w-xl">
        <input
          type="text"
          placeholder="Sök Ruta..."
          className="w-full bg-gray-800 text-white placeholder:text-gray-500 rounded-lg border border-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
        />
      </div>

      <div className="relative flex flex-wrap items-center justify-end md:justify-center">
        <div className="flex items-center gap-2 md:absolute md:right-0">
          <button
            type="button"
            aria-label={isOpen ? 'Stäng meny' : 'Öppna meny'}
            aria-expanded={isOpen}
            aria-controls="huvudmeny"
            className="md:hidden w-10 h-10 text-2xl text-white rounded-lg cursor-pointer hover:bg-gray-800"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? '✕' : '☰'}
          </button>

          <button
            type="button"
            title="Favoriter"
            aria-label="Favoriter"
            className="p-2 rounded-lg cursor-pointer hover:bg-gray-800"
            onClick={() => console.log('klick!')}
          >
            <img src={star} alt="" className="w-6 h-6" />
          </button>

          <button
            type="button"
            title="Logga in"
            aria-label="Logga in"
            className="p-2 rounded-lg cursor-pointer hover:bg-gray-800"
            onClick={() => console.log('Logga in!')}
          >
            <img src={logIn} alt="" className="w-6 h-6" />
          </button>
        </div>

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
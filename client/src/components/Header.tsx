import star from '../assets/star.svg'
import logIn from '../assets/logIn.svg'
import headerImage from '../assets/headerImage.png'

function Header() {
  return (
    <header
      className="bg-cover bg-center bg-no-repeat text-amber-300 px-10 pt-10 pb-3 shadow-amber-500 shadow-lg flex flex-col gap-6"
      style={{ backgroundImage: `url(${headerImage})` }}
    >
      <h1 className="text-5xl font-bold">MovieVault</h1>

       <div className="relative self-center w-full max-w-xl">
    <input
        type="text"
        placeholder="Sök Ruta..."
        className="w-full bg-gray-800 text-white placeholder:text-gray-500 rounded-lg border border-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
    />
    </div>

      <div className="relative flex justify-center items-center">
        <nav className="text-white">
          <ul className="flex gap-6 [&_a:hover]:underline">
            <li><a href="/">Alla</a></li>
            <li><a href="/films">Filmer</a></li>
            <li><a href="/series">Serier</a></li>
            <li><a href="/kids">Barn</a></li>
            <li><a href="/news">Nytt</a></li>
            <li><a href="/coming-soon">Kommer Snart</a></li>
          </ul>
        </nav>

        <div className="absolute right-0 flex gap-2">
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
      </div>
    </header>
  )
}

export default Header;

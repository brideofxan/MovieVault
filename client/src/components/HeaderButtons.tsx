import star from '../assets/star.svg'
import logIn from '../assets/logIn.svg'

type HeaderButtonsProps = {
  isOpen: boolean
  setIsOpen: (isOpen: boolean) => void
}

function HeaderButtons({ isOpen, setIsOpen }: HeaderButtonsProps) {
  return (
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
  )
}

export default HeaderButtons
type MenuButtonProps = {
  isOpen: boolean
  setIsOpen: (isOpen: boolean) => void
}

function MenuButton({ isOpen, setIsOpen }: MenuButtonProps) {
  return (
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
  )
}

export default MenuButton
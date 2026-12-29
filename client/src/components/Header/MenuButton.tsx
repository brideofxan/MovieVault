type MenuButtonProps = {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
};

function MenuButton({ isOpen, setIsOpen }: MenuButtonProps) {
  return (
    <button
      type="button"
      aria-label={isOpen ? "Stäng meny" : "Öppna meny"}
      aria-expanded={isOpen}
      aria-controls="huvudmeny"
      className="h-10 w-10 cursor-pointer rounded-lg text-2xl text-white hover:bg-gray-800 sm:hidden"
      onClick={() => setIsOpen(!isOpen)}
    >
      {isOpen ? "✕" : "☰"}
    </button>
  );
}

export default MenuButton;


function SearchBar() {
  return (
    <div className="relative self-center w-full max-w-xl">
      <input
        type="text"
        placeholder="Sök Ruta..."
        className="w-full bg-gray-800 text-white placeholder:text-gray-500 rounded-lg border border-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
      />
    </div>
  )
}

export default SearchBar
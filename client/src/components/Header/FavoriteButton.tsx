import star from '../../assets/star-filled.svg'

function FavoriteButton() {
  return (
    <button
      type="button"
      title="Favoriter"
      aria-label="Favoriter"
      className="p-2 rounded-lg cursor-pointer hover:bg-gray-800"
      onClick={() => console.log('klick!')}
    >
      <img src={star} alt="" className="w-6 h-6" />
    </button>
  )
}

export default FavoriteButton
import logIn from '../../assets/logIn.svg'

function LoginButton() {
  return (
    <button
      type="button"
      title="Logga in"
      aria-label="Logga in"
      className="p-2 rounded-lg cursor-pointer hover:bg-gray-800"
      onClick={() => console.log('Logga in!')}
    >
      <img src={logIn} alt="" className="w-6 h-6" />
    </button>
  )
}

export default LoginButton
import { useState } from "react";
import { Link } from "react-router-dom";
import { FormInput } from "../components/ui/FormInput";

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.SyntheticEvent) => {
    e.preventDefault();
    console.log("Loggar in med:", { email, password });
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col items-center justify-center p-4">
      <h1 className="text-3xl font-bold mb-6">Logga in</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-neutral-900 w-full max-w-md p-8 rounded-lg flex flex-col gap-4"
      >

        <FormInput
          type="email"
          placeholder="Email"
          value={email}
          onChange={setEmail}
        />

        <FormInput
          type="password"
          placeholder="Lösenord"
          value={password}
          onChange={setPassword}
        />

        <div className="text-right">
          <a href="#" className="text-xs text-neutral-300 underline hover:text-white">
            Glömt ditt lösenord?
          </a>
        </div>

        <button
          type="submit"
          className="mt-2 mx-auto bg-white text-black font-semibold px-14 py-3 rounded-full hover:bg-neutral-200 transition cursor-pointer"
        >
          Logga in
        </button>
      </form>

      <p className="mt-6 text-sm text-neutral-300">
        Inget konto?{" "}
        <Link to="/register" className="text-green-500 font-semibold hover:underline">
          Registrera dig HÄR
        </Link>
      </p>

      <p className="mt-8 text-xs text-neutral-400 text-center max-w-xs">
        Läs mer om hur vi behandlar dina personuppgifter i{" "}
        <a href="/terms" className="text-white underline hover:text-neutral-300">
          användarvillkor
        </a>
      </p>
    </div>
  );
}
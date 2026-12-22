import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { FormInput } from "../components/ui/FormInput";

export function RegisterPage() {
  const [email, setEmail] = useState("");
  const [confirmEmail, setConfirmEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    setError("");

    if (email !== confirmEmail) {
      setError("E-postadresserna matchar inte.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Lösenorden matchar inte.");
      return;
    }

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Kunde inte skapa konto.");
        return;
      }

      navigate("/login");
    } catch (err) {
      setError("Kunde inte nå servern.");
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col items-center justify-center p-4">
      <Link 
        to="/" 
        className="mb-4 text-sm text-neutral-400 hover:text-white transition"
      >
        &larr; Tillbaka till MovieVault 
      </Link>
      
      <h1 className="text-2xl sm:text-3xl font-bold mb-6">Registrera dig</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-neutral-900 w-full max-w-md p-6 sm:p-8 rounded-lg flex flex-col gap-4"
      >

        {error && (
          <p className="bg-red-500/20 border border-red-500 text-red-300 text-xs p-3 rounded text-center">
            {error}
          </p>
        )}

        <FormInput
          type="email"
          placeholder="Email"
          value={email}
          onChange={setEmail}
        />

        <FormInput
          type="email"
          placeholder="Bekräfta email"
          value={confirmEmail}
          onChange={setConfirmEmail}
        />

        <FormInput
          type="password"
          placeholder="Lösenord"
          value={password}
          onChange={setPassword}
        />

        <FormInput
          type="password"
          placeholder="Bekräfta lösenord"
          value={confirmPassword}
          onChange={setConfirmPassword}
        />

        <button
          type="submit"
          className="mt-2 w-full sm:w-auto sm:mx-auto bg-white text-black font-semibold px-14 py-3 rounded-full hover:bg-neutral-200 transition cursor-pointer"
        >
          Registrera
        </button>
      </form>

      <p className="mt-6 text-sm text-neutral-300">
        Har du redan ett konto?{" "}
        <Link to="/login" className="text-green-500 font-semibold hover:underline">
          Logga in HÄR
        </Link>
      </p>

      <p className="mt-8 text-xs text-neutral-400 text-center max-w-xs">
        Läs mer om hur vi behandlar dina personuppgifter i{" "}
        <Link to="/terms" className="text-white underline hover:text-neutral-300">
          användarvillkor
        </Link>
      </p>
    </div>
  );
}


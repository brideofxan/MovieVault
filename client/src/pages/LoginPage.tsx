import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FormInput } from "../components/ui/FormInput";

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate(); 

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    setError("");

  try {
      const response = await fetch("http://localhost:8000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Inloggningen misslyckades.");
        return;
      }

      localStorage.setItem("user", JSON.stringify(data.user));

      navigate("/");
    } catch (err) {
      setError("Kunde inte nå servern. Kontrollera att backend är igång.");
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
      
      <h1 className="text-3xl font-bold mb-6">Logga in</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-neutral-900 w-full max-w-md p-8 rounded-lg flex flex-col gap-4"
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
          type="password"
          placeholder="Lösenord"
          value={password}
          onChange={setPassword}
        />

        <div className="text-right">
          <Link to="/forgot-password" className="text-sm text-neutral-300 underline hover:text-white">
          Glömt ditt lösenord?
          </Link>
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
        <Link to="/terms" className="text-white underline hover:text-neutral-300">
          användarvillkor
        </Link>
      </p>
    </div>
  );
}
import { useState } from "react";
import { Link } from "react-router";
import { FormInput } from "../components/ui/FormInput";

interface User {
  id: number;
  email: string;
}

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [loggedInUser, setLoggedInUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  //const navigate = useNavigate();

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");

    try {
      const response = await fetch("/api/login", {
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
      setLoggedInUser(data.user);
      setSuccessMessage("Du är nu inloggad!");
      setEmail("");
      setPassword("");

      // Avkommentera när startsidan "/" är klar!
      // navigate("/");
    } catch (err) {
      setError("Kunde inte nå servern. Kontrollera att backend är igång.");
    }
  };

  const handleLogout = async () => {
    setError("");
    setSuccessMessage("");

    try {
      await fetch("/api/logout", {
        method: "POST",
      });
    } catch (err) {
      console.error("Kunde inte nå servern vid utloggning:", err);
    } finally {
      localStorage.removeItem("user");
      setLoggedInUser(null);
      setSuccessMessage("Du har loggats ut.");
    }
  };

  return (
    <div
      className={`min-h-screen bg-neutral-950 text-white flex flex-col items-center justify-center p-4 ${
        loggedInUser ? "pt-24 sm:pt-20" : ""
      }`}
    >
      {loggedInUser && (
        <header className="fixed top-0 left-0 right-0 z-50 bg-neutral-900/95 backdrop-blur border-b border-neutral-800 px-4 sm:px-8 py-3">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-center sm:justify-end gap-2 sm:gap-4">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-green-400 shrink-0" />
              <p className="text-sm text-neutral-300">
                Inloggad som{" "}
                <span className="text-white font-semibold">{loggedInUser.email}</span>
              </p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="w-full sm:w-auto bg-red-900 hover:bg-red-800 border border-red-700/60 text-white text-xs font-semibold px-5 py-2 rounded-full transition cursor-pointer"
            >
              Logga ut
            </button>
          </div>
        </header>
      )}

      <Link
        to="/"
        className="mb-4 text-sm text-neutral-400 hover:text-white transition"
      >
        &larr; Tillbaka till MovieVault
      </Link>

      <h1 className="text-2xl sm:text-3xl font-bold mb-6">Logga in</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-neutral-900 w-full max-w-md p-6 sm:p-8 rounded-lg flex flex-col gap-4"
      >
        {error && (
          <p className="bg-red-500/20 border border-red-500 text-red-300 text-xs p-3 rounded text-center">
            {error}
          </p>
        )}

        {successMessage && (
          <p className="bg-green-500/20 border border-green-500 text-green-300 text-xs p-3 rounded text-center">
            {successMessage}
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
          <Link
            to="/forgot-password"
            className="text-sm text-neutral-300 underline hover:text-white"
          >
            Glömt ditt lösenord?
          </Link>
        </div>

        <button
          type="submit"
          className="mt-2 w-full sm:w-auto sm:mx-auto bg-white text-black font-semibold px-14 py-3 rounded-full hover:bg-neutral-200 transition cursor-pointer"
        >
          Logga in
        </button>
      </form>

      <p className="mt-6 text-sm text-neutral-300">
        Inget konto?{" "}
        <Link
          to="/register"
          className="text-green-500 font-semibold hover:underline"
        >
          Registrera dig HÄR
        </Link>
      </p>

      <p className="mt-8 text-xs text-neutral-400 text-center max-w-xs">
        Läs mer om hur vi behandlar dina personuppgifter i{" "}
        <Link
          to="/terms"
          className="text-white underline hover:text-neutral-300"
        >
          användarvillkor
        </Link>
      </p>
    </div>
  );
}

import { useState } from "react";
import { Link } from "react-router";
import { FormInput } from "../components/ui/FormInput";
import Button from "../components/ui/Button";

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
      className={`flex min-h-screen flex-col items-center justify-center bg-neutral-950 p-4 text-white ${
        loggedInUser ? "pt-24 sm:pt-20" : ""
      }`}
    >
      {loggedInUser && (
        <header className="fixed top-0 right-0 left-0 z-50 border-b border-neutral-800 bg-neutral-900/95 px-4 py-3 backdrop-blur sm:px-8">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-2 sm:flex-row sm:justify-end sm:gap-4">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-green-400" />
              <p className="text-sm text-neutral-300">
                Inloggad som{" "}
                <span className="font-semibold text-white">
                  {loggedInUser.email}
                </span>
              </p>
            </div>

            <Button
              type="button"
              variant="logout"
              size="sm"
              onClick={handleLogout}
              className="w-full sm:w-auto"
            >
              Logga ut
            </Button>
          </div>
        </header>
      )}

      <Link
        to="/"
        className="mb-4 text-sm text-neutral-400 transition hover:text-white"
      >
        &larr; Tillbaka till MovieVault
      </Link>

      <h1 className="mb-6 text-2xl font-bold sm:text-3xl">Logga in</h1>

      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-md flex-col gap-4 rounded-lg bg-neutral-900 p-6 sm:p-8"
      >
        {error && (
          <p className="rounded border border-red-500 bg-red-500/20 p-3 text-center text-xs text-red-300">
            {error}
          </p>
        )}

        {successMessage && (
          <p className="rounded border border-green-500 bg-green-500/20 p-3 text-center text-xs text-green-300">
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

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="mt-2 w-full sm:mx-auto sm:w-auto"
        >
          Logga in
        </Button>
      </form>

      <p className="mt-6 text-sm text-neutral-300">
        Inget konto?{" "}
        <Link
          to="/register"
          className="font-semibold text-green-500 hover:underline"
        >
          Registrera dig HÄR
        </Link>
      </p>

      <p className="mt-8 max-w-xs text-center text-xs text-neutral-400">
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

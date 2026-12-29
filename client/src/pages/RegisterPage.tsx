import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { FormInput } from "../components/ui/FormInput";
import Button from "../components/ui/Button";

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
    <div className="flex min-h-screen flex-col items-center justify-center bg-neutral-950 p-4 text-white">
      <Link
        to="/"
        className="mb-4 text-sm text-neutral-400 transition hover:text-white"
      >
        &larr; Tillbaka till MovieVault
      </Link>

      <h1 className="mb-6 text-2xl font-bold sm:text-3xl">Registrera dig</h1>

      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-md flex-col gap-4 rounded-lg bg-neutral-900 p-6 sm:p-8"
      >
        {error && (
          <p className="rounded border border-red-500 bg-red-500/20 p-3 text-center text-xs text-red-300">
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

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="mt-2 w-full sm:mx-auto sm:w-auto"
        >
          Registrera
        </Button>
      </form>

      <p className="mt-6 text-sm text-neutral-300">
        Har du redan ett konto?{" "}
        <Link
          to="/login"
          className="font-semibold text-green-500 hover:underline"
        >
          Logga in HÄR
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

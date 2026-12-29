import { useState } from "react";
import { Link } from "react-router";
import { FormInput } from "../components/ui/FormInput";
import Button from "../components/ui/Button";

export function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.SyntheticEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black px-4 text-white">
      <h1 className="mb-6 text-2xl font-bold sm:text-3xl">
        Glömt ditt lösenord?
      </h1>

      <div className="w-full max-w-md rounded-lg bg-neutral-900 p-6 sm:p-8">
        {submitted ? (
          <div className="space-y-6 text-center">
            <p className="text-sm leading-relaxed text-neutral-300">
              Om det finns ett konto registrerat på{" "}
              <span className="font-semibold text-white">{email}</span> har vi
              nu skickat en återställningslänk.
            </p>
            <Link
              to="/login"
              className="inline-block rounded-full bg-white px-6 py-2.5 font-semibold text-black transition hover:bg-neutral-200"
            >
              Tillbaka till inloggning
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="mb-4 text-sm text-neutral-400">
              Ange din e-postadress så skickar vi instruktioner för hur du
              återställer ditt lösenord.
            </p>

            <FormInput
              type="email"
              placeholder="Email"
              value={email}
              onChange={setEmail}
            />

            <div className="flex justify-center pt-2">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="mt-2 w-full sm:mx-auto sm:w-auto"
              >
                Skicka återställningslänk
              </Button>
            </div>

            <div className="pt-2 text-center">
              <Link
                to="/login"
                className="text-sm text-neutral-400 underline hover:text-white"
              >
                Avbryt och gå tillbaka
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

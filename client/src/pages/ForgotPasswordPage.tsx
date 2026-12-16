import { useState } from "react";
import { Link } from "react-router";
import { FormInput } from "../components/ui/FormInput";

export function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.SyntheticEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6">Glömt ditt lösenord?</h1>

      <div className="w-full max-w-md bg-neutral-900 p-6 sm:p-8 rounded-lg">
        {submitted ? (
          <div className="text-center space-y-6">
            <p className="text-neutral-300 text-sm leading-relaxed">
              Om det finns ett konto registrerat på <span className="text-white font-semibold">{email}</span> har vi nu skickat en återställningslänk.
            </p>
            <Link
              to="/login"
              className="inline-block bg-white text-black font-semibold px-6 py-2.5 rounded-full hover:bg-neutral-200 transition"
            >
              Tillbaka till inloggning
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-neutral-400 text-sm mb-4">
              Ange din e-postadress så skickar vi instruktioner för hur du återställer ditt lösenord.
            </p>

            <FormInput
              type="email"
              placeholder="Email"
              value={email}
              onChange={setEmail}
            />

            <div className="pt-2 flex justify-center">
              <button
                type="submit"
                className="mt-2 w-full sm:w-auto sm:mx-auto bg-white text-black font-semibold px-14 py-3 rounded-full hover:bg-neutral-200 transition cursor-pointer"
              >
                Skicka återställningslänk
              </button>
            </div>

            <div className="text-center pt-2">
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

import { useNavigate } from "react-router";
import Button from "../components/ui/Button";

export function TermsPage() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black px-4 py-12 text-white">
      <div className="w-full max-w-2xl space-y-6 rounded-lg bg-neutral-900 p-8">
        <h1 className="text-center text-3xl font-bold">Användarvillkor</h1>

        <div className="space-y-4 text-sm leading-relaxed text-neutral-300">
          <section>
            <h2 className="mb-1 text-lg font-semibold text-white">
              1. Om MovieVault
            </h2>
            <p>
              MovieVault är ett skolprojekt skapat i utbildningssyfte. Tjänsten
              är till för att utforska och hantera filmer i en demomiljö.
            </p>
          </section>

          <section>
            <h2 className="mb-1 text-lg font-semibold text-white">
              2. Personuppgifter & Konto
            </h2>
            <p>
              När du skapar ett konto sparar vi din e-postadress och ett
              krypterat lösenord i vår lokala databas. Uppgifterna används
              enbart för att du ska kunna logga in och delas inte vidare med
              tredje part.
            </p>
          </section>

          <section>
            <h2 className="mb-1 text-lg font-semibold text-white">3. Ansvar</h2>
            <p>
              Eftersom detta är ett utbildningsprojekt lämnas inga garantier för
              driftsäkerhet eller att sparad data behålls över tid. Använd inte
              riktiga lösenord som du använder på andra tjänster.
            </p>
          </section>
        </div>

        <div className="pt-4 text-center">
          <Button
            type="button"
            variant="primary"
            size="lg"
            onClick={() => navigate(-1)}
            className="inline-block"
          >
            Tillbaka
          </Button>
        </div>
      </div>
    </div>
  );
}

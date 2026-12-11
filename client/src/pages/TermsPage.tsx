import { useNavigate } from "react-router-dom";

export function TermsPage() {
    const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full bg-neutral-900 p-8 rounded-lg space-y-6">
        <h1 className="text-3xl font-bold text-center">Användarvillkor</h1>

        <div className="space-y-4 text-neutral-300 text-sm leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-white mb-1">1. Om MovieVault</h2>
            <p>
              MovieVault är ett skolprojekt skapat i utbildningssyfte. Tjänsten är till för att
              utforska och hantera filmer i en demomiljö.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-1">2. Personuppgifter & Konto</h2>
            <p>
              När du skapar ett konto sparar vi din e-postadress och ett krypterat lösenord i vår
              lokala databas. Uppgifterna används enbart för att du ska kunna logga in och delas
              inte vidare med tredje part.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-1">3. Ansvar</h2>
            <p>
              Eftersom detta är ett utbildningsprojekt lämnas inga garantier för driftsäkerhet eller
              att sparad data behålls över tid. Använd inte riktiga lösenord som du använder på
              andra tjänster.
            </p>
          </section>
        </div>

        <div className="pt-4 text-center">
          <button
            onClick={() => navigate(-1)}
            className="inline-block bg-white text-black font-semibold px-6 py-2.5 rounded-full hover:bg-neutral-200 transition cursor-pointer">
            Tillbaka
          </button>
        </div>
      </div>
    </div>
  );
}





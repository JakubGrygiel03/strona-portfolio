import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Polityka prywatności",
  description: "Jak GrygielStudio przetwarza dane z formularza wyceny. Bez śledzących skryptów reklamowych.",
  alternates: { canonical: "/polityka-prywatnosci" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <p className="text-sm font-medium text-cobalt">Dokument</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-[-0.03em] text-heading">Polityka prywatności</h1>
      <div className="mt-8 space-y-6 text-base leading-7 text-body">
        <h2 className="text-xl font-semibold text-heading">Kto jest administratorem</h2>
        <p>
          Administratorem danych jest {siteConfig.person}, działający jako {siteConfig.name} ({siteConfig.location}). Kontakt: {siteConfig.email}, tel. {siteConfig.phoneDisplay}.
        </p>
        <h2 className="text-xl font-semibold text-heading">Jakie dane i po co</h2>
        <p>
          Z formularza wyceny: imię, adres e-mail, opcjonalnie nazwa firmy, opis projektu oraz wybrany rodzaj strony, dodatki, budżet, termin i orientacyjna wycena. Używam ich, żeby odpowiedzieć na zapytanie i ustalić zakres strony (art. 6 ust. 1 lit. b RODO) oraz bronić się przed ewentualnymi roszczeniami (art. 6 ust. 1 lit. f RODO). Podanie danych jest dobrowolne, ale bez nich nie odpowiem.
        </p>
        <p>
          Przy wysyłaniu formularza serwer chwilowo zapamiętuje adres IP, żeby ograniczyć spam (art. 6 ust. 1 lit. f RODO). Dostawca hostingu prowadzi też zwykłe logi techniczne.
        </p>
        <h2 className="text-xl font-semibold text-heading">Komu przekazuję dane</h2>
        <p>
          Vercel (hosting), Supabase (baza zapytań), Resend (wysyłka e-maili) i Google (skrzynka Gmail). Część z nich działa także poza Europejskim Obszarem Gospodarczym, np. w USA, na zasadach z RODO, np. na podstawie standardowych klauzul umownych. Nie sprzedaję danych.
        </p>
        <h2 className="text-xl font-semibold text-heading">Jak długo</h2>
        <p>
          Tak długo, jak trwa rozmowa, a jeśli dojdzie do współpracy, przez czas realizacji i rozliczenia oraz do przedawnienia roszczeń. Rozliczenia odbywają się na podstawie umowy o dzieło.
        </p>
        <h2 className="text-xl font-semibold text-heading">Cookies</h2>
        <p>
          Strona nie używa cookies śledzących, statystyk zewnętrznych ani pikseli reklamowych. Czcionki są serwowane z tej samej domeny.
        </p>
        <h2 className="text-xl font-semibold text-heading">Twoje prawa</h2>
        <p>
          Masz prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przeniesienia i sprzeciwu. Możesz też złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa).
        </p>
        <p>
          Ostatnia aktualizacja: 2 stycznia 2027 r.
        </p>
        <p>
          <Link href="/" className="font-medium text-heading underline decoration-cobalt decoration-2 underline-offset-4">
            Wróć na stronę główną
          </Link>
        </p>
      </div>
    </article>
  );
}

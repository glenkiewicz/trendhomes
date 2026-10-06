import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "../components/SectionHeading";

// Strona docelowa po udanej wysyłce formularza (ContactSection) — pomiar konwersji w GA/GTM.
export const metadata: Metadata = {
  title: "Dziękujemy za zapytanie | Trendhomes",
  robots: { index: false, follow: false },
};

const NEXT_STEPS = [
  { label: "Zobacz nasze realizacje", href: "/realizacje" },
  {
    label: "Sprawdź, czy łapiesz się na dofinansowanie w 2026",
    href: "/blog/dofinansowanie-okna-drzwi-2026",
  },
  {
    label: "Zobacz, jak wygląda wymiana okien w zamieszkanym domu",
    href: "/blog/wymiana-okien-w-zamieszkalym-domu-bez-chaosu",
  },
];

export default function ThankYouPage() {
  return (
    <main className="bg-white py-10 md:py-20">
      <div className="mx-auto max-w-[1440px] px-3 md:px-5">
        <SectionHeading as="h1" lines={["Dziękujemy, mamy Twoje zapytanie"]} />

        <div className="mt-4 max-w-[867px] text-base leading-relaxed text-dark md:mt-6 md:text-xl">
          <p>Odzywamy się szybko, żeby dopytać o szczegóły i umówić pomiar.</p>
          <p className="mt-2">
            Nie chcesz czekać? Zadzwoń do nas od razu:{" "}
            <a href="tel:735721222" className="font-bold text-pink hover:text-pink/80 transition-colors">
              735 721 222
            </a>
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:mt-12 md:gap-10 lg:grid-cols-2">
          <div className="bg-section-light px-6 py-8 md:px-10 md:py-10">
            <h2 className="text-xl font-bold text-dark">Kontakt bezpośredni</h2>
            <div className="mt-4 text-lg leading-relaxed text-dark">
              <p>
                Telefon:{" "}
                <a href="tel:735721222" className="hover:text-pink transition-colors">
                  735 721 222
                </a>
              </p>
              <p>
                E-mail:{" "}
                <a href="mailto:kontakt@trendhomes.pl" className="hover:text-pink transition-colors">
                  kontakt@trendhomes.pl
                </a>
              </p>
              <p>Salon: Piastowska 3, 38-500 Sanok</p>
            </div>
          </div>

          <div className="bg-section-light px-6 py-8 md:px-10 md:py-10">
            <h2 className="text-xl font-bold text-dark">W międzyczasie</h2>
            <ul className="mt-4 flex flex-col gap-3 text-lg leading-relaxed">
              {NEXT_STEPS.map((step) => (
                <li key={step.href}>
                  <Link
                    href={step.href}
                    className="group inline-flex items-start gap-2 text-dark transition-colors hover:text-pink"
                  >
                    <span className="text-pink transition-transform group-hover:translate-x-1">→</span>
                    {step.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex justify-center md:mt-14">
          <Link
            href="/"
            className="btn-pink inline-flex h-11 items-center justify-center px-8 text-sm font-bold text-[#f6f6f6] sm:h-[52px] sm:px-10 sm:text-base"
          >
            Wróć na stronę główną
          </Link>
        </div>
      </div>
    </main>
  );
}

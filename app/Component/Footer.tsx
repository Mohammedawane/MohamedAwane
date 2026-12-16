import Brand from "./Brand";
import { FORMATIONS } from "@/app/data/formations";
import { UPCOMING } from "@/app/data/upcoming";

const EMAIL = "info@nexo-skills.com";

export default function Footer({ lang }: { lang: string }) {
  const columns = [
    {
      title: "Formations",
      links: [
        ...FORMATIONS.map((f) => ({ label: f.title, href: `/${lang}/${f.slug}` })),
        ...UPCOMING.map((f) => ({ label: `${f.name} (prochainement)`, href: `/${lang}/${f.slug}` })),
      ],
    },
    {
      title: "Informations",
      links: [
        { label: "Entreprise", href: `/${lang}/entreprise` },
        { label: "Questions fréquentes", href: `/${lang}#faq` },
        { label: "Politique de confidentialité", href: `/${lang}/legal/privacy` },
        { label: "Conditions générales", href: `/${lang}/legal/terms` },
        { label: "Politique de remboursement", href: `/${lang}/legal/refund` },
      ],
    },
    {
      title: "Contact",
      links: [
        { label: EMAIL, href: `mailto:${EMAIL}` },
        { label: "WhatsApp : +212 788 521 630", href: "https://wa.me/212788521630" },
        { label: "Envoyer un message", href: `/${lang}#nous-contacter` },
      ],
    },
  ];

  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Brand lang={lang} />
            <p className="mt-4 text-sm leading-relaxed text-gray-600">
              Formations en ligne en qualité, hygiène, sécurité et environnement.
            </p>
          </div>
          {columns.map((c) => (
            <div key={c.title}>
              <p className="mb-3 text-sm font-bold text-gray-900">{c.title}</p>
              <ul>
                {c.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="inline-block py-1.5 text-sm text-gray-600 hover:text-teal-700">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {/* Right padding keeps the text clear of the floating WhatsApp button. */}
        <p className="mt-10 border-t border-gray-200 pr-16 pt-6 text-xs text-gray-500">
          © {new Date().getFullYear()} Nexo Skills. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}

import { FORMATIONS } from "@/app/data/formations";

export default function FormationCards({ lang }: { lang: string }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {FORMATIONS.map((f) => (
        <article key={f.slug} className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="bg-gradient-to-br from-[#0f2f52] via-[#1A4A7A] to-teal-700 p-6 text-white md:p-8">
            <p className="text-sm font-medium text-teal-100">{f.domain}</p>
            <h3 className="mt-1 text-2xl font-extrabold">{f.title}</h3>
            <p className="mt-4 inline-block rounded-full bg-amber-500 px-4 py-1.5 text-xs font-bold">{f.badge}</p>
          </div>

          <div className="flex flex-1 flex-col p-6 md:p-8">
            <p className="text-sm leading-relaxed text-gray-700 md:text-base">{f.description}</p>

            <ul className="mt-5 space-y-2">
              {f.topics.map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-sm text-gray-800">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="mt-0.5 h-4 w-4 shrink-0 text-teal-600">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
                  {t}
                </li>
              ))}
            </ul>

            <dl className="my-6 divide-y divide-gray-100 border-y border-gray-100 text-sm">
              {[
                ["Dates", f.dates],
                ["Examen", f.exam],
                ["Prix", f.price],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-2.5">
                  <dt className="text-gray-600">{k}</dt>
                  <dd className="text-right font-semibold text-gray-900">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-auto space-y-2 text-center">
              <a
                href={`/${lang}/${f.slug}#inscription`}
                className="block rounded-lg bg-amber-500 px-6 py-3.5 text-sm font-bold text-white shadow transition hover:bg-amber-600"
              >
                {f.cta}
              </a>
              <a
                href={`/${lang}/${f.slug}`}
                aria-label={`Voir le programme ${f.name}`}
                className="block rounded-lg px-6 py-3 text-sm font-semibold text-[#1A4A7A] transition hover:bg-gray-50"
              >
                Voir le programme
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
